console.log("#8. JavaScript homework example file");

/*
 * #1
 * Створення та додавання DOM-елемента
 */

function createDomElement(tagName, textContent, container) {
  const element = document.createElement(tagName);
  element.textContent = textContent;
  container.appendChild(element);
  return element;
}

// Демонстрація
const container = document.body;
createDomElement("p", "This paragraph was added using JavaScript.", container);

/*
 * #2
 * Встановлення cookie на 10 секунд
 */

function setUserInfoCookie(key, value) {
  const encodedValue = encodeURIComponent(key + "=" + value);

  const date = new Date();
  date.setTime(date.getTime() + 10 * 1000); // 10 секунд

  document.cookie =
    "userInfo=" + encodedValue + "; expires=" + date.toUTCString() + "; path=/";

  console.log("Cookie saved:", key, value);
}

// Демонстрація
setUserInfoCookie("language", "en");

/*
 * #3
 * Робота з sessionStorage
 */

function saveUserInfo(key, value) {
  sessionStorage.setItem(key, value);
  console.log(`Saved ${key}: ${value}`);
}

function getUserInfo(key) {
  const value = sessionStorage.getItem(key);
  console.log(`Retrieved ${key}: ${value}`);
  return value;
}

// Демонстрація
saveUserInfo("username", "JohnDoe");
getUserInfo("username");

export { createDomElement, setUserInfoCookie, saveUserInfo, getUserInfo };
