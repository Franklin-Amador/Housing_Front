const API_BASE = 'https://housing-api-eta.vercel.app';

export const housingAPI = {
  async predict(features) {
    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(features),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail?.[0]?.msg || 'Error en la predicción');
      }

      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Error al conectar con la API');
    }
  },

  async batchPredict(instances) {
    try {
      const response = await fetch(`${API_BASE}/batch-predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ instances }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail?.[0]?.msg || 'Error en la predicción batch');
      }

      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Error al conectar con la API');
    }
  },

  async getHealth() {
    try {
      const response = await fetch(`${API_BASE}/health`);
      return await response.json();
    } catch (error) {
      return { status: 'offline', error: error.message };
    }
  },

  async getModelInfo() {
    try {
      const response = await fetch(`${API_BASE}/model-info`);
      return await response.json();
    } catch (error) {
      return { error: error.message };
    }
  },
};
