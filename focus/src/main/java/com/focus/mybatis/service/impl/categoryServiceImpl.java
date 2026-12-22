package com.focus.mybatis.service.impl;


import com.focus.mybatis.dao.categoryMapper;
import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.service.categoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("categoryService")
public class categoryServiceImpl implements categoryService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private categoryMapper mapper;

    @Transactional(readOnly = false)
    @Override
    public Integer insertCategory(screenCategory screenCategory) {
        return mapper.insertCategory(screenCategory);
    }
    @Transactional(readOnly = false)
    @Override
    public void createTable(String tableName) {
        mapper.createTable(tableName);
    }

    @Transactional(readOnly = false)
    @Override
    public void deleteCategory(Integer categoryID) {
        mapper.deleteCategory(categoryID);
    }
    @Transactional(readOnly = false)
    @Override
    public void dropTable(String tableName) {
        mapper.dropTable(tableName);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer updateCategory(screenCategory screenCategory) {
        return mapper.updateCategory(screenCategory);
    }
    @Transactional(readOnly = false)
    @Override
    public void updateTableName(String oldTableName,String newTableName) {
        mapper.updateTableName(oldTableName,newTableName);
    }
}
