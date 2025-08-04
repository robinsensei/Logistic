package com.Logistics.LogisticsBackend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.Logistics.LogisticsBackend.security.AdminAccessDeniedHandler;
import com.Logistics.LogisticsBackend.security.JwtAuthenticationFilter;
import static com.Logistics.LogisticsBackend.user.Role.ADMIN;
import static com.Logistics.LogisticsBackend.user.Role.USER;
import static com.Logistics.LogisticsBackend.user.Role.CLIENT;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private static final String API_V1_PREFIX = "/api/v1";

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;
    private final AdminAccessDeniedHandler adminAccessDeniedHandler;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(AbstractHttpConfigurer::disable)
                .exceptionHandling(exception -> exception
                        .accessDeniedHandler(adminAccessDeniedHandler)
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .requestMatchers(
                                API_V1_PREFIX + "/auth/**",
                                "/v3/api-docs/**",
                                "/swagger-ui/**"
                        ).permitAll()

                        // Allow any authenticated user to view data
                        .requestMatchers(HttpMethod.GET,
                                API_V1_PREFIX + "/buses/**",
                                API_V1_PREFIX + "/stops/**",
                                API_V1_PREFIX + "/routes/**",
                                API_V1_PREFIX + "/routestops/**"
                        ).hasAnyAuthority(ADMIN.name(), USER.name(), CLIENT.name())
                        .requestMatchers(HttpMethod.POST,
                                API_V1_PREFIX + "/routes/**",
                                API_V1_PREFIX + "/buses/**",
                                API_V1_PREFIX + "/stops/**",
                                API_V1_PREFIX + "/routestops/**"
                        ).hasAuthority(ADMIN.name())
                        .requestMatchers(HttpMethod.PUT,
                                API_V1_PREFIX + "/routes/**",
                                API_V1_PREFIX + "/buses/**",
                                
                                
                                API_V1_PREFIX + "/stops/**",
                                API_V1_PREFIX + "/routestops/**"
                        ).hasAuthority(ADMIN.name())
                        .requestMatchers(HttpMethod.DELETE,
                                API_V1_PREFIX + "/routes/**",
                                API_V1_PREFIX + "/buses/**",
                                API_V1_PREFIX + "/stops/**",
                                API_V1_PREFIX + "/routestops/**"
                        ).hasAuthority(ADMIN.name())

                        .requestMatchers(API_V1_PREFIX + "/admin/**", API_V1_PREFIX + "/users/**").hasAuthority(ADMIN.name())

                        .anyRequest().authenticated()
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:5173"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}