import { useState } from "react";
import Layout from "./components/Layout";
import Card from "./components/Card";
import WishModal from "./components/WishModal";

const wishes = [
"Днес е ден за позитивни мисли 💭",
"Усмивката ти прави деня по-светъл 😊",
"Вярвай в себе си – можеш повече, отколкото мислиш!",
"Всеки ден е нов шанс да бъдеш по-добър!",
"Ти си важен и значим – не го забравяй!",
"Нека всеки твой ден започва с усмивка и завършва с гордост от постигнатото 😊",
"Пожелавам ти смелост да мечтаеш голямо и сила да го постигнеш 🚀",
"Нека щастието те намира дори в най‑малките моменти ✨",
"Да бъде пътят ти светъл, а сърцето ти уверено във всяка стъпка 🌟",
"Пожелавам ти хора, които те разбират, и моменти, които те вдъхновяват 🤝",
"Нека късметът бъде твой верен приятел, а успехът — твоята сянка 🍀",
"Да имаш повече поводи да се усмихваш, отколкото да се тревожиш 😄",
"Пожелавам ти здраве, спокойствие и увереност във всичко, което правиш 💪",
"Нека мечтите ти бъдат по‑силни от страховете ти 🌈",
"Да бъде годината ти пълна с нови възможности и красиви моменти 🎉",
  
];

export default function App() {
  const [currentWish, setCurrentWish] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateWish = () => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      let newWish;
      do {
        newWish = wishes[Math.floor(Math.random() * wishes.length)];
      } while (newWish === currentWish);

      setCurrentWish(newWish);
      setModalOpen(true);
      setLoading(false);
    }, 500);
  };

  return (
    <Layout>
      <Card onGenerate={generateWish} loading={loading} />

      {modalOpen && (
        <WishModal
          wish={currentWish}
          onClose={() => setModalOpen(false)}
        />
      )}
    </Layout>
  );
}
