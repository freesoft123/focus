package com.focus.mybatis.dao;

import com.focus.mybatis.pojo.media;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface mediaMapper {
    List<media> mediaByPage(@Param("type")String type, @Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    Integer mediaCount(@Param("type")String type, @Param("search")String search);
    Integer insertMedia(@Param("media") media media);
    void deleteMedia(@Param("id")Integer id);
}
