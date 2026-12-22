package com.focus.mybatis.dao;


import com.focus.mybatis.pojo.screen;
import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.pojo.screenInfo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface screenMapper {
    Integer screenCount(@Param("screenCategory")String screenCategory, @Param("search")String search);
    Integer screenExist(@Param("screenCategory")String screenCategory,@Param("screenID")Integer screenID);//判断某个大屏类别中是否存在某个ID值的大屏
    Integer CategoryExist(@Param("screenCategory")String screenCategory);//判断数据库中是否存在某个大屏类别
    List<screenInfo> screenByPage(@Param("screenCategory")String screenCategory, @Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    List<screenCategory> getScreenCategory();
    Integer insertScreen(@Param("screenCategory")String screenCategory,@Param("screen")screen screen);
    Integer updateScreen(@Param("screenCategory")String screenCategory,@Param("screen")screen screen);
    Integer updateStatus(@Param("screenCategory")String screenCategory,@Param("screen")screen screen);
    screen getScreen(@Param("screenCategory")String screenCategory,@Param("screenID")Integer screenID);
    void deleteScreen(@Param("screenCategory")String screenCategory,@Param("screenID")Integer screenID);
}
