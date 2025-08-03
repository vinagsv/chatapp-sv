const MessageSkeleton = ({ size }) => {
  // Create an array of skeleton messages
  const skeletonMessages = Array(size).fill(null);

  return (
    <div className="flex-1 overflow-y-auto p-2 lg:p-4 space-y-2 lg:space-y-4">
      {skeletonMessages.map((_, idx) => (
        <div
          key={idx}
          className={`chat ${idx % 2 === 0 ? "chat-start" : "chat-end"}`}
        >
          {/* Only show avatar for received messages (chat-start) */}
          {idx % 2 === 0 && (
            <div className="chat-image avatar">
              <div className="w-7 h-7 lg:w-10 lg:h-10 rounded-full">
                <div className="skeleton w-full h-full rounded-full" />
              </div>
            </div>
          )}

          <div className="chat-bubble bg-transparent p-0">
            <div
              className={`skeleton h-12 lg:h-16 ${
                idx % 3 === 0
                  ? "w-[180px] lg:w-[300px]"
                  : idx % 3 === 1
                  ? "w-[220px] lg:w-[400px]"
                  : "w-[150px] lg:w-[250px]"
              } rounded-2xl`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageSkeleton;
