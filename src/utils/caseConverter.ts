import camelcaseKeys from "camelcase-keys";
import snakecaseKeys from "snakecase-keys";

// 객체의 키를 카멜 케이스로 변환
export const toCamelCase = <T extends Record<string, any>>(obj: T) => {
  return camelcaseKeys(obj, { deep: true });
};

// 객체의 키를 스네이크 케이스로 변환
export const toSnakeCase = <T extends Record<string, any>>(obj: T) => {
  return snakecaseKeys(obj, { deep: true });
};
