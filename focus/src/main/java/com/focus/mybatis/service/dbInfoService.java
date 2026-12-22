package com.focus.mybatis.service;

import com.focus.mybatis.pojo.dbInfo;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface dbInfoService {
    Integer dbInfoCount(String search);
    List<dbInfo> dbInfoByPage(String search, Integer pageBegin, Integer pageSize);
    dbInfo dbInfoByName(String dbName);
    List<String>  dbNameList();
    Integer insertDbInfo(dbInfo dbInfo);
    Integer updateDbInfo(dbInfo dbInfo);
    void deleteDbInfo(Integer ID);
}
