package com.focus.front.security;

import com.focus.front.security.JwtAuthenticationTokenFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.util.Collections;


/**
 * 类描述 -> SpringSecurity配置类
 *
 * @Author: zcl
 * @Date: 2024/08/02
 */
@Configuration
@EnableWebSecurity // 是开启SpringSecurity的默认行为
public class SecurityConfig {
    /**
     * 方法描述 -> 生成令牌认证过滤器
     *
     * @Return: @return {@link OncePerRequestFilter }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Bean
    public OncePerRequestFilter oncePerRequestFilter(){
        return new JwtAuthenticationTokenFilter();
    }

    /**
     * 方法描述 -> 密码明文加密方式配置
     *
     * @Return: @return {@link PasswordEncoder }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }
    /**
     * 方法描述 -> 获取AuthenticationManager（认证管理器），登录时认证使用
     *
     * @param authenticationConfiguration 认证配置
     * @Return: @return {@link AuthenticationManager }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }
    /**
     * 方法描述 -> 获取SecurityFilterChain（过滤器链），配置过滤器
     *
     * @param http httpSecurity
     * @Return: @return {@link SecurityFilterChain }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return  http
                // 基于 token，不需要 csrf
                .csrf().disable()
                // 开启跨域以便前端调用接口
                .cors().configurationSource(corsConfigurationSource())
                .and()
                .authorizeRequests()
                // 指定某些接口不需要通过验证即可访问。登录接口肯定是不需要认证的
                .antMatchers("/login", "/sendSM", "/captchalogin", "/register").permitAll()
                // 静态资源，可匿名访问
                .antMatchers(HttpMethod.GET, "/", "/avatar/*.*", "/media/*.*", "/map/*.*", "/component/*.*", "/background/**", "/upload/**", "/*.html", "/**/*.html", "/**/*.css", "/**/*.js", "/profile/**").permitAll()
                // 这里意思是其它所有接口需要认证才能访问
                .anyRequest().authenticated()
                .and()
                // 基于 token，不需要 session
                .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                .and()
                .addFilterBefore(oncePerRequestFilter(), UsernamePasswordAuthenticationFilter.class)
                .build();
    }
    /**
     * 方法描述 -> 配置跨源访问(CORS)
     *
     * @Return: @return {@link CorsConfigurationSource }
     * @Author: zcl
     * @Date: 2024/08/02
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedHeaders(Collections.singletonList("*"));
        configuration.setAllowedMethods(Collections.singletonList("*"));
        configuration.setAllowedOrigins(Collections.singletonList("*"));
        configuration.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
