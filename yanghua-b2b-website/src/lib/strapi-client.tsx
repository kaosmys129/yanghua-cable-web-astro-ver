import Strapi, { StrapiLocale } from "strapi-sdk-js";
import { Article } from "./types";

// 从环境变量中获取 Strapi URL
const getStrapiURL = () => {
  const url = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1338';
  // 确保URL不包含 /api 后缀，因为strapi-sdk-js会自动添加
  return url.replace(/\/api\/?$/, '');
};

const STRAPI_BASE_URL = getStrapiURL();
console.log('🔧 Strapi Base URL:', STRAPI_BASE_URL);
console.log('🔧 环境变量 NEXT_PUBLIC_STRAPI_API_URL:', process.env.NEXT_PUBLIC_STRAPI_API_URL);

const strapi = new Strapi({ url: STRAPI_BASE_URL });

export async function getAllArticles(): Promise<{ data: Article[] }> {
  try {
    console.log('🚀 开始获取所有文章...');
    console.log('📡 SDK 将请求到:', `${STRAPI_BASE_URL}/api/articles`);
    console.log('🔧 检查 Strapi 服务是否运行在 1338 端口...');
    
    const articles = await strapi.find("articles", {
      populate: {
        cover: { populate: "*" },
        author: {
          populate: {
            avatar: { populate: "*" },
          },
        },
        blocks: {
          populate: "*",
        },
      },
    });
    
    console.log('✅ 文章获取成功:', articles);
    console.log('📊 文章数量:', articles?.data?.length || 0);
    
    return articles as { data: Article[] };
  } catch (error) {
    console.error("❌ 获取文章时出错:", error);
    
    // 类型安全的错误处理
    const errorDetails = error instanceof Error ? {
      message: error.message,
      name: error.name,
      stack: error.stack
    } : {
      message: String(error),
      name: "Unknown Error",
      stack: undefined
    };
    
    console.error("🔍 错误详情:", errorDetails);
    
    // 尝试直接 fetch 来获取更详细的错误信息
    try {
      console.log('🔄 尝试直接 fetch...');
      const directResponse = await fetch(`${STRAPI_BASE_URL}/api/articles`);
      console.log('📡 直接请求状态:', directResponse.status);
      
      if (!directResponse.ok) {
        const errorText = await directResponse.text();
        console.error('📄 错误响应内容:', errorText);
      } else {
        const data = await directResponse.json();
        console.log('✅ 直接请求成功:', data);
      }
    } catch (fetchError) {
      console.error('🚨 直接 fetch 也失败:', fetchError);
    }
    
    throw error;
  }
}

export async function getArticleBySlug(
  slug: string,
  locale: StrapiLocale = "en"
): Promise<Article | null> {
  try {
    console.log('🔍 [开始] 根据slug获取文章:', slug);
    console.log('🌍 [语言] 环境:', locale);
    console.log('🔗 [URL] Strapi Base URL:', STRAPI_BASE_URL);
    
    // 检查参数有效性
    if (!slug) {
      console.error('❌ [Error] slug 参数为空');
      return null;
    }
    
    // 恢复locale过滤器，因为现在Articles模型已经启用了i18n
    const filterParams = {
      filters: {
        slug: {
          $eq: slug,
        },
        locale: {
          $eq: locale,
        },
      },
      populate: {
        cover: { populate: "*" },
        author: {
          populate: {
            avatar: { populate: "*" },
          },
        },
        blocks: {
          populate: "*",
        },
      },
    };
    
    console.log('🔎 [Query] 查询参数:', JSON.stringify(filterParams, null, 2));
    
    const articles = await strapi.find("articles", filterParams);
    
    console.log('✅ 根据slug查询结果:', articles);
    
    if (articles?.data && articles.data.length > 0) {
      const article = articles.data[0] as Article;
      console.log('📄 找到文章:', article.title);
      return article;
    }
    
    console.log('❌ 未找到匹配的文章');
    return null;
  } catch (error) {
    console.error("❌ [错误] 根据slug获取文章时出错:", error);
    console.error("❌ [参数] 查询参数 - slug:", slug, "locale:", locale);
    
    // 类型安全的错误处理
    const errorDetails = error instanceof Error ? {
      message: error.message,
      name: error.name,
      stack: error.stack
    } : {
      message: String(error),
      name: "Unknown Error",
      stack: undefined
    };
    
    console.error("🔍 [错误详情] 详细信息:", errorDetails);
    
    // 尝试直接 fetch 来获取更详细的错误信息
    try {
      console.log('🔄 [备用] 尝试直接 fetch...');
      
      // 构建完整的查询URL（包含locale过滤器）
      const queryUrl = `${STRAPI_BASE_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&filters[locale][$eq]=${locale}&populate=*`;
      console.log('🔗 [备用] 直接请求URL:', queryUrl);
      
      const directResponse = await fetch(queryUrl);
      console.log('📡 [备用] 直接请求状态:', directResponse.status);
      console.log('📡 [备用] 响应头:', Object.fromEntries(directResponse.headers.entries()));
      
      if (!directResponse.ok) {
        const errorText = await directResponse.text();
        console.error('📄 [备用] 错误响应内容:', errorText);
        
        // 尝试解析JSON错误信息
        try {
          const errorJson = JSON.parse(errorText);
          console.error('📄 [备用] 解析后的错误:', errorJson);
        } catch {
          console.error('📄 [备用] 无法解析错误响应为JSON');
        }
      } else {
        const data = await directResponse.json();
        console.log('✅ [备用] 直接请求成功:', data);
        
        // 如果直接请求成功，返回数据
        if (data?.data && data.data.length > 0) {
          console.log('✅ [备用] 使用直接请求的结果');
          return data.data[0] as Article;
        }
      }
    } catch (fetchError) {
      console.error('🚨 [备用] 直接 fetch 也失败:', fetchError);
    }
    
    return null;
  }
}

// ... existing code ...