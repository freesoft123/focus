package com.focus.mybatis.service;

import com.focus.mybatis.pojo.screenCategory;

public interface categoryService {
    Integer insertCategory(screenCategory screenCategory);
    void createTable(String tableName);
    void deleteCategory(Integer categoryID);
    void dropTable(String tableName);
    Integer updateCategory(screenCategory screenCategory);
    void updateTableName(String oldTableName,String newTableName);
}
