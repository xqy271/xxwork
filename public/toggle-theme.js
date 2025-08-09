// 修改1: 更新主题名称
const primaryColorScheme = ""; // "skyblue" | "lightgreen"
const currentTheme = localStorage.getItem("theme");

function getPreferTheme() {
  if (currentTheme) return currentTheme;
  if (primaryColorScheme) return primaryColorScheme;
  
  // 修改2: 将系统偏好映射到新主题
  // 这里假设系统深色模式对应天蓝，浅色模式对应浅绿
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "skyblue"
    : "lightgreen";
}

let themeValue = getPreferTheme();

function setPreference() {
  localStorage.setItem("theme", themeValue);
  reflectPreference();
}

function reflectPreference() {
  // 修改3: 更新HTML属性
  document.firstElementChild.setAttribute("data-theme", themeValue);
  
  // 修改4: 更新按钮标签
  const themeName = themeValue === "skyblue" ? "天蓝主题" : "浅绿主题";
  document.querySelector("#theme-btn")?.setAttribute("aria-label", themeName);
  
  // 移动端主题色设置保持不变
  const body = document.body;
  if (body) {
    const bgColor = window.getComputedStyle(body).backgroundColor;
    document
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", bgColor);
  }
}

reflectPreference();

window.onload = () => {
  function setThemeFeature() {
    reflectPreference();
    
    // 修改5: 更新切换逻辑
    document.querySelector("#theme-btn")?.addEventListener("click", () => {
      themeValue = themeValue === "skyblue" ? "lightgreen" : "skyblue";
      setPreference();
    });
  }

  setThemeFeature();
  document.addEventListener("astro:after-swap", setThemeFeature);
};

// 修改6: 更新系统偏好监听
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", ({ matches: isDark }) => {
    themeValue = isDark ? "skyblue" : "lightgreen";
    setPreference();
  });
