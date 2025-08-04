package com.Logistics.LogisticsBackend.user;

import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {


    UserResponse toUserResponse(User user);
}