package com.focus.mybatis.service.impl;

import com.focus.mybatis.dao.screenMapper;
import com.focus.mybatis.pojo.screen;
import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.pojo.screenInfo;
import com.focus.mybatis.pojo.user;
import com.focus.mybatis.service.screenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;


@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("screenService")
public class screenServiceImpl implements screenService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private screenMapper mapper;

    @Transactional(readOnly = true)
    @Override
    public Integer screenCount(String screenCategory, String search) {
        return mapper.screenCount(screenCategory, search);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer screenExist(String screenCategory, Integer screenID) {
        return mapper.screenExist(screenCategory, screenID);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer CategoryExist(String screenCategory) {
        return mapper.CategoryExist(screenCategory);
    }

    @Transactional(readOnly = true)
    @Override
    public List<screenInfo> screenByPage(String screenCategory, String search, Integer pageBegin, Integer pageSize) {
        return mapper.screenByPage(screenCategory,search,pageBegin,pageSize);
    }

    @Transactional(readOnly = true)
    @Override
    public List<screenCategory> getScreenCategory() {
        return mapper.getScreenCategory();
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertScreen(String screenCategory, screen screen) {
        return mapper.insertScreen(screenCategory,screen);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer updateScreen(String screenCategory, screen screen) {
        return mapper.updateScreen(screenCategory,screen);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer updateStatus(String screenCategory, screen screen) {
        return mapper.updateStatus(screenCategory,screen);
    }
    @Transactional(readOnly = true)
    @Override
    public screen getScreen(String screenCategory, Integer screenID) {
        return mapper.getScreen(screenCategory,screenID);
    }
    @Transactional(readOnly = false)
    @Override
    public void deleteScreen(String screenCategory, Integer screenID) {
        mapper.deleteScreen(screenCategory,screenID);
    }

    @Transactional(readOnly = false)
    @Override
    public boolean confirmPassword(String screenCategory,Integer screenID, String password) {
        screen screen = mapper.getScreen(screenCategory, screenID);
        if(password.equals(screen.getPassword())) {
            return true;
        } else {
            return false;
        }
    }
}
