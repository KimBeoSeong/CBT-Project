import ky, { HTTPError } from "ky";

export const api = ky.create({
  prefixUrl: import.meta.env.VITE_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-type": "application/json",
  },
  hooks: {
    afterResponse: [
      async (_input, _options, response) => {
        try {
          const cloned = response.clone();
          console.log(await cloned.json());
        } catch (err) {
          if (err instanceof HTTPError) {
            console.error(err);
          }
        }
      },
    ],
  },
});
