package com.focus.mybatis.dao;


import com.focus.mybatis.pojo.component;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface componentMapper {
    List<component> componentByPage(@Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    Integer componentCount(@Param("search")String search);
    Integer insertComponent(@Param("component") component component);
    Integer updateComponent(@Param("component") component component);
    void deleteComponent(@Param("id")Integer id);
}
