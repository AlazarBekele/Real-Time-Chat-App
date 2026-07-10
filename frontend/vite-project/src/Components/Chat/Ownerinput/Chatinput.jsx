import { useState, useEffect } from "react";
import { auth } from "../../../firebase/firebase";
import { Icons } from "../../../assets/Icons/Icons";
import { db } from "../../../firebase/firebase";
import {
  collection,
  setDoc,
  serverTimestamp,
  doc,
  addDoc,
  updateDoc,
} from "firebase/firestore";

function Chatinput({ selectedConversation, setMessages }) {
  const [message, setMessagesInput] = useState("");

  useEffect(() => {
    setMessages([]);
  }, [selectedConversation, setMessages]);

  const handelSend = async () => {
    // Participan Conversation
    const CurrentUser = auth.currentUser;
    const ParticipantUser = selectedConversation;

    const chatID = [CurrentUser.uid, ParticipantUser.uid].sort().join("_");

    if (!message.trim()) return;
    console.log(message);
    setMessagesInput("");

    const tempMessages = {
      id: crypto.randomUUID(),
      text: message,
      chatID,
      senderId: CurrentUser.uid,
      createdAt: Date.now(),
      status: "sending",
    };
    setMessages((prev) => [...prev, tempMessages]);

    await setDoc(doc(db, "chats", chatID), {
      participants: chatID,
      lastMessage: message,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log("Save on DB!!");

    await addDoc(collection(db, "chats", chatID, "messages"), {
      senderId: CurrentUser.uid,
      text: message,
      createdAt: serverTimestamp(),
    });
    console.log("Message Saved!!");

    await updateDoc(doc(db, "chats", chatID), {
      lastMessage: message,
      createdAt: serverTimestamp(),
    });
    console.log("Update the metadata!!");
  };

  return (
    <>
      <div className="w-full p-4 flex justify-start items-center border-t border-gray-200">
        <div className="w-1/10 p-2 flex justify-end items-center">
          <Icons.plus className="text-gray-500 size-8 p-2 rounded-full text-gray-600 flex items-center justify-center transition duration-300 hover:bg-indigo-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2" />
        </div>
        <div className="w-8/10">
          <input
            className="ps-5 bg-indigo-100 w-full p-2 rounded-lg outline-none"
            type="text"
            value={message}
            onChange={(e) => setMessagesInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handelSend();
              }
            }}
            placeholder="Type a message..."
          />
        </div>
        <div className="w-1/10 p-2 flex justify-start items-center">
          <Icons.send
            className="text-gray-500 size-9 p-2 rounded-full text-gray-600 flex items-center justify-center bg-indigo-100"
            onClick={handelSend}
          />
        </div>
      </div>
    </>
  );
}

export default Chatinput;
