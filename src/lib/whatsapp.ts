const NUMBER = "923069691905";

export function whatsappLink(message?: string) {
  const url = `https://wa.me/${NUMBER}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

export function courseMessage(courseTitle: string, name = "") {
  const intro = name.trim() ? `my name is ${name.trim()}. ` : "";
  const course = /course/i.test(courseTitle)
    ? courseTitle
    : `${courseTitle} course`;
  return `Assalam o alaikum, ${intro}I want details of the ${course}.`;
}

export function serviceMessage(serviceTitle: string, name = "") {
  const intro = name.trim() ? `my name is ${name.trim()}. ` : "";
  const service = /services$/i.test(serviceTitle)
    ? serviceTitle
    : `${serviceTitle} service`;
  return `Assalam o alaikum, ${intro}I want to ask about your ${service}.`;
}
