import { useEffect, useState } from "react";

const useFetch = (apiCall) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiCall()
      .then((res) => setData(res))
      .finally(() => setLoading(false));
  }, [apiCall]);

  return { data, loading };
};

export default useFetch;