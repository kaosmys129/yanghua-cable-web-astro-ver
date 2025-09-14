#!/usr/bin/env node

// 简单的Strapi连接测试脚本
const fetch = require('node-fetch');

const STRAPI_URL = 'http://localhost:1338';

async function testStrapiConnection() {
  console.log('🔍 测试Strapi连接...');
  console.log('📡 测试URL:', STRAPI_URL);
  
  try {
    // 测试基本连接
    console.log('\n1. 测试基本连接...');
    const healthResponse = await fetch(`${STRAPI_URL}/_health`);
    console.log('❤️ 健康检查状态:', healthResponse.status);
    
    // 测试API根路径
    console.log('\n2. 测试API根路径...');
    const apiResponse = await fetch(`${STRAPI_URL}/api`);
    console.log('🔌 API根路径状态:', apiResponse.status);
    
    // 测试articles端点
    console.log('\n3. 测试articles端点...');
    const articlesResponse = await fetch(`${STRAPI_URL}/api/articles`);
    console.log('📰 Articles端点状态:', articlesResponse.status);
    
    if (articlesResponse.ok) {
      const articlesData = await articlesResponse.json();
      console.log('📊 Articles数据:', JSON.stringify(articlesData, null, 2));
    } else {
      const errorText = await articlesResponse.text();
      console.error('❌ Articles错误响应:', errorText);
    }
    
    // 测试特定文章
    console.log('\n4. 测试特定文章查询...');
    const specificArticleUrl = `${STRAPI_URL}/api/articles?filters[slug][$eq]=a-bug-is-becoming-a-meme-on-the-internet&populate=*`;
    console.log('🔍 查询URL:', specificArticleUrl);
    
    const specificResponse = await fetch(specificArticleUrl);
    console.log('🎯 特定文章状态:', specificResponse.status);
    
    if (specificResponse.ok) {
      const specificData = await specificResponse.json();
      console.log('📄 特定文章数据:', JSON.stringify(specificData, null, 2));
    } else {
      const errorText = await specificResponse.text();
      console.error('❌ 特定文章错误:', errorText);
    }
    
  } catch (error) {
    console.error('💥 连接测试失败:', error.message);
    console.error('🔧 请确保Strapi服务正在运行在端口1338');
  }
}

testStrapiConnection();