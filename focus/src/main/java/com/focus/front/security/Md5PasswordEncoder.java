package com.focus.front.security;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.util.DigestUtils;

import java.util.Arrays;

/**
 * 类描述 -> 自定义md5加密
 *
 * @Author: zcl
 * @Date: 2024/08/02
 */
public class Md5PasswordEncoder implements PasswordEncoder {
    /**
     * 方法描述 -> 对密码进行md5加密
     *
     * @param rawPassword 未加密密码
     * @Return: @return {@link String }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Override
    public String encode(CharSequence rawPassword) {
        return Arrays.toString(DigestUtils.md5Digest(rawPassword.toString().getBytes()));
    }

    /**
     * 方法描述 -> 判断密码是否匹配
     *
     * @param rawPassword 未加密密码
     * @param encodedPassword 加密后的密码
     * @Return: @return boolean
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Override
    public boolean matches(CharSequence rawPassword, String encodedPassword) {
        return encodedPassword.equals(Arrays.toString(DigestUtils.md5Digest(rawPassword.toString().getBytes())));
    }

}
