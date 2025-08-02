import qs from "qs";
import { getStrapiURL } from "./api-helper";

//el parametro de options se usa para cabeceras como credenciales, apikey, configuraciones...
export const fecthApi = async (
  path: string,
  urlParamsObjetc = {},
  options = {},
) => {
  try {
    const mergedOptions = {
      next: { revalidate: 60 },
      ...options,
      headers: { ContentType: "application/json" },
    };

    const queryString = qs.stringify(urlParamsObjetc, {
      encodeValuesOnly: true,
    });

    const requestUrl = `${getStrapiURL(
      `/api${path}${queryString ? `?${queryString}` : ""}`,
    )}`;

    const res = await fetch(requestUrl, mergedOptions);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw new Error("Error fetching API");
  }
};
