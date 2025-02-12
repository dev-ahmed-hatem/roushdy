export const get_class_title = ({ classNo }: { classNo?: string }) => {
  let title;
  switch (classNo) {
    case "1":
      title = "الأول";
      break;
    case "2":
      title = "الثاني";
      break;
    case "3":
      title = "الثالث";
      break;
  }
  return title;
};

// Utility function to get cookies
export const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
};

export function getCsrfToken() {
  const name = "csrftoken=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const cookies = decodedCookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i].trim();
    if (cookie.startsWith(name)) {
      return cookie.substring(name.length);
    }
  }
  return null;
}
