package com.focus.front.security;

import com.focus.mybatis.pojo.user;
import lombok.Getter;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

import java.util.Collection;

/**
 * 类描述 -> 自定义用户
 *
 * @Author: zcl
 * @Date: 2024/08/02
 */
@Setter
@Getter
public class SecUser extends User {
    private user user;
    public  SecUser(user user, Collection<? extends GrantedAuthority> authorities) {
        super(user.getUsername(), user.getPassword(), authorities);
        this.user = user;
    }
}
