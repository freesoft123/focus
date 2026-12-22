package com.focus.mybatis.dao;


import com.focus.mybatis.pojo.map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface mapMapper {
    List<map> mapByPage(@Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    Integer mapCount(@Param("search")String search);
    Integer insertMap(@Param("map") map map);
    void deleteMap(@Param("id")Integer id);
}
