package com.focus.mybatis.service;

import com.focus.mybatis.pojo.screen;
import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.pojo.screenInfo;

import java.util.List;

public interface screenService {
    Integer screenCount(String screenCategory, String search);
    Integer screenExist(String screenCategory,Integer screenID);
    Integer CategoryExist(String screenCategory);
    List<screenInfo> screenByPage(String screenCategory, String search, Integer pageBegin, Integer pageSize);
    List<screenCategory> getScreenCategory();
    Integer insertScreen(String screenCategory,screen screen);
    Integer updateScreen(String screenCategory,screen screen);
    Integer updateStatus(String screenCategory,screen screen);
    screen getScreen(String screenCategory,Integer screenID);
    void deleteScreen(String screenCategory,Integer screenID);
    boolean confirmPassword(String screenCategory,Integer screenID, String password);
}
