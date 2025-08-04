package com.Logistics.LogisticsBackend.auth;

import com.Logistics.LogisticsBackend.user.User;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T12:22:07+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class ClientMapperImpl implements ClientMapper {

    @Override
    public ClientResponse toClientResponse(User user) {
        if ( user == null ) {
            return null;
        }

        ClientResponse.ClientResponseBuilder clientResponse = ClientResponse.builder();

        clientResponse.id( user.getId() );
        clientResponse.firstname( user.getFirstname() );
        clientResponse.lastname( user.getLastname() );
        clientResponse.email( user.getEmail() );
        clientResponse.role( user.getRole() );

        return clientResponse.build();
    }
}
