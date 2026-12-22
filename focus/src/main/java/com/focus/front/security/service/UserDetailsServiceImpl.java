package com.focus.front.security.service;


import com.focus.front.security.LoginUser;
import com.focus.mybatis.dao.userMapper;
import com.focus.mybatis.pojo.user;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Objects;

/**
 * 类描述 -> 实现UserDetailsService接口，重写方法
 *
 * @Author: zcl
 * @Date: 2024/08/02
 */
@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private userMapper mapper;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        user user = mapper.getUserByUsername(username);
        if (Objects.isNull(user)){
            throw new UsernameNotFoundException("用户名不存在!");
        }

        if(user.getStatus() == 0) {
            throw new RuntimeException("账号已停用!");
        }

        return new LoginUser(user, Collections.emptyList());
    }
}
