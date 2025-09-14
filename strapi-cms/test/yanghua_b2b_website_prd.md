{
  "name": "test-scripts",
  "version": "1.0.0",
  "description": "测试脚本集合",
  "scripts": {
    "test:connection": "node test-strapi-connection.js",
    "test:env": "node test-env-config.js", 
    "test:ports": "node test-port-availability.js",
    "test:database": "node test-database-connection.js",
    "test:all": "node test-system-complete.js"
  },
  "dependencies": {
    "axios": "^1.11.0"
  }
}