package com.focus.mybatis.dao;



import com.focus.mybatis.pojo.screenCategory;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface categoryMapper {
    Integer insertCategory(@Param("screenCategory") screenCategory screenCategory);
    void createTable(@Param("tableName")String tableName);
    void deleteCategory(@Param("categoryID")Integer categoryID);
    void dropTable(@Param("tableName")String tableName);
    Integer updateCategory(@Param("screenCategory") screenCategory screenCategory);
    void updateTableName(@Param("oldTableName")String oldTableName,@Param("newTableName")String newTableName);
}
