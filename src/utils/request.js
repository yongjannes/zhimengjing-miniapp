export default function request(options) {
  const token = uni.getStorageSync("token"); // 从本地缓存获取 token

  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      // VITE_APP_BASE_API 是在 Vite 项目的 .env.development 或 .env.production 文件中配置的环境变量
      url: `${import.meta.env.VITE_APP_BASE_API}${options.url}`,
      header: {
        ...options.header,
        // 根据后端要求，通常 token 前会加上 'Bearer '
        Authorization: token ? `Bearer ${token}` : "",
      },
      success: (response) => {
        const resData = response.data;
        // 假设业务状态码 200 表示成功
        if (resData.code === 200) {
          // 请求成功，只返回有效数据
          resolve(resData.data);
        } else {
          // 业务处理失败，弹出提示
          uni.showToast({
            title: resData.msg || "业务处理失败",
            icon: "none",
            duration: 2000,
          });
          reject({
            message: resData.msg || "业务处理失败",
            code: resData.code,
          });
        }
      },
      fail: (error) => {
        // 网络请求失败，弹出提示
        uni.showToast({
          title: "网络请求失败",
          icon: "none",
          duration: 2000,
        });
        reject({
          message: "网络请求失败",
          error,
        });
      },
    });
  });
}
