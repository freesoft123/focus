package com.focus.mybatis.dao;


import com.focus.mybatis.pojo.dbInfo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface dbInfoMapper {
    Integer dbInfoCount(@Param("search")String search);
    List<dbInfo> dbInfoByPage(@Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    dbInfo dbInfoByName(@Param("dbName")String dbName);
    List<String> dbNameList();
    Integer insertDbInfo(@Param("dbInfo") dbInfo dbInfo);
    Integer updateDbInfo(@Param("dbInfo") dbInfo dbInfo);
    void deleteDbInfo(@Param("ID") Integer ID);
}
