exports.handler = async () => {
  const body = {
    headline: "Uma retrospectiva linda, pessoal e pronta para postar.",
    milestones: [
      {
        date: "2025-07-11",
        title: "Nos conhecemos",
        text: "O começo discreto de uma história que ainda ia ficar enorme."
      },
      {
        date: "2025-12-05",
        title: "Primeiro beijo",
        text: "Aquele capítulo que muda o ritmo de tudo."
      },
      {
        date: "2025-07-15",
        title: "Estamos juntos",
        text: "O amor ganhou nome, data e lugar."
      }
    ]
  };

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify(body)
  };
};
