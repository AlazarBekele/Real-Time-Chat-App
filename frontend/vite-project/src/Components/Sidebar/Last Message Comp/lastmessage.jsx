import { useEffect } from "react";
import { doc } from "firebase/firestore";
import { auth, db } from "../../../firebase/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

function LastMessageFun({ selectedConversation }) {
  useEffect(() => {
    const getLastMessage = async () => {
      const q = query(
        collection(db, "chats"),
        where("participants", "array-contains", auth.currentUser.uid),
      );

      const querySnapshot = await getDocs(q);
      const chats = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("This LastMessage chat: ", chats.uid);
    };

    getLastMessage();
  }, []);
  return (
    <>
      <div>
        <p>LastMessage:</p>
      </div>
    </>
  );
}

export default LastMessageFun;
