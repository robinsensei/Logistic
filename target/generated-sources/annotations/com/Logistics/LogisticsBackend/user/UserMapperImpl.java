package com.Logistics.LogisticsBackend.user;

import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T12:22:07+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public UserResponse toUserResponse(User user) {
        if ( user == null ) {
            return null;
        }

        UserResponse.UserResponseBuilder userResponse = UserResponse.builder();

        userResponse.id( user.getId() );
        userResponse.firstname( user.getFirstname() );
        userResponse.lastname( user.getLastname() );
        userResponse.email( user.getEmail() );
        userResponse.role( user.getRole() );
        userResponse.contactNumber( user.getContactNumber() );
        userResponse.employeeId( user.getEmployeeId() );
        userResponse.licenseNumber( user.getLicenseNumber() );
        userResponse.licenseExpiry( user.getLicenseExpiry() );
        userResponse.idType( user.getIdType() );
        userResponse.idNumber( user.getIdNumber() );
        userResponse.idImageUrl( user.getIdImageUrl() );
        userResponse.verified( user.isVerified() );
        userResponse.status( user.getStatus() );
        userResponse.createdAt( user.getCreatedAt() );
        userResponse.updatedAt( user.getUpdatedAt() );

        return userResponse.build();
    }
}
