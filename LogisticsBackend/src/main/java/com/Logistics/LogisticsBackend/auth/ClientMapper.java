package com.Logistics.LogisticsBackend.auth;

import com.Logistics.LogisticsBackend.user.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ClientMapper {

    @Mapping(target = "token", ignore = true)
    ClientResponse toClientResponse(User user);
}