// Pages
import Chatbody from "../ChatBody/chatbody";
import UserProfile from "../../userProfile/userprofile";

function RenderChatBody({ view, setView, selectedConversation, messages }) {
  return (
    <>
      <div className="w-full h-[100%] flex justify-center items-center">
        {view === "chat" && (
          <Chatbody
            selectedConversation={selectedConversation}
            messages={messages}
          />
        )}
        {view === "profile" && (
          <UserProfile
            setView={setView}
            selectedConversation={selectedConversation}
          />
        )}
      </div>
    </>
  );
}

export default RenderChatBody;
