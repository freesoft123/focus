package com.focus.build.dao;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Map;

@Mapper
public interface sqlQueryMapper {
    public List<Map<String, Object>> sqlQuery(@Param("sql")String sql);
}
