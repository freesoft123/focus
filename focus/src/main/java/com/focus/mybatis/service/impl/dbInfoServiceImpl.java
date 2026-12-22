package com.focus.mybatis.service.impl;


import com.focus.mybatis.dao.dbInfoMapper;
import com.focus.mybatis.pojo.dbInfo;
import com.focus.mybatis.service.dbInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("dbInfoService")
public class dbInfoServiceImpl implements dbInfoService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private dbInfoMapper mapper;

    @Transactional(readOnly = true)
    @Override
    public Integer dbInfoCount(String search) {
        return mapper.dbInfoCount(search);
    }

    @Transactional(readOnly = true)
    @Override
    public List<dbInfo> dbInfoByPage(String search, Integer pageBegin, Integer pageSize) {
        return mapper.dbInfoByPage(search, pageBegin,pageSize);
    }
    @Transactional(readOnly = true)
    @Override
    public dbInfo dbInfoByName(String dbName) {
        return mapper.dbInfoByName(dbName);
    }
    @Transactional(readOnly = true)
    @Override
    public List<String>  dbNameList() {
        return mapper.dbNameList();
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertDbInfo(dbInfo dbInfo) {
        return mapper.insertDbInfo(dbInfo);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer updateDbInfo(dbInfo dbInfo) {
        return mapper.updateDbInfo(dbInfo);
    }
    @Transactional(readOnly = false)
    @Override
    public void deleteDbInfo(Integer ID) {
        mapper.deleteDbInfo(ID);
    }
}
