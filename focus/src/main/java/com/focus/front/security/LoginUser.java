package com.focus.front.security;

import com.focus.mybatis.pojo.user;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

import java.util.Collection;
import java.util.Collections;

/**
 * 类描述 -> 自定义用户
 *
 * @Author: zcl
 * @Date: 2024/08/02
 */
@Setter
@Getter
public class LoginUser extends User {
    private user user;
    public LoginUser() {
        super("x", "x", Collections.emptyList());
    }
    public LoginUser(String username, String password, Collection<? extends GrantedAuthority> authorities) {
        super(username, password, authorities);
    }
    public LoginUser(user user, Collection<? extends GrantedAuthority> authorities) {
        super(user.getUsername(), user.getPassword(), authorities);
        this.user = user;
    }
}
