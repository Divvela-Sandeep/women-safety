import React from "react";
import Sidebar from "../Components/Dash/Sidebar";

const ChatScreen = () => {
  return (
    <div className="d-flex">
      <Sidebar />

      {/* Chat container */}
      <div className="flex-grow-1 mx-3 mt-2">
        {/* Close button */}
        <div className="text-end">
          <i className="fa-solid fa-square-xmark fa-xl"></i>
        </div>

        {/* Example chat cards */}
        <div className="card mt-3">
          <div className="card-body">
            <h5 className="card-title">
              Victim name (shows emergency service for victim)
            </h5>
          </div>
        </div>

        <div className="card mt-3">
          <div className="card-body">
            <blockquote className="blockquote mb-0">
              <p>Help me help!</p>
              <footer className="blockquote-footer">
                <cite title="Source Title">Victim Name</cite>
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="card mt-3">
          <div className="card-body">
            <blockquote className="blockquote mb-0">
              <p>Help is on the way</p>
              <footer className="blockquote-footer">
                <cite title="Source Title">Emergency Service</cite>
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Chat input */}
        <div className="d-flex flex-column mt-4">
          <textarea
            className="form-control mb-2"
            rows={3}
            placeholder="Type your message..."
          />
          <button type="button" className="btn btn-primary align-self-end">
            Send Message
          </button>
        </div>
      </div>

      {/* Mobile/centered chat card */}
      <div className="row d-flex w-100 mt-5 justify-content-center">
        <div className="col-md-8 col-lg-6 col-xl-4">
          <div
            className="card"
            id="chat1"
            style={{ borderRadius: 15 }}
          >
            <div
              className="card-header d-flex justify-content-between align-items-center p-3 bg-info text-white border-bottom-0"
              style={{ borderTopLeftRadius: 15, borderTopRightRadius: 15 }}
            >
              <i className="fas fa-angle-left" />
              <p className="mb-0 fw-bold">Live Chat</p>
              <i className="fas fa-times" />
            </div>

            <div className="card-body">
              {/* Message from victim */}
              <div className="d-flex flex-row justify-content-start mb-3">
                <div
                  className="p-3 ms-3"
                  style={{
                    borderRadius: 15,
                    backgroundColor: "rgba(57, 192, 237, 0.2)",
                  }}
                >
                  <p className="small mb-0">Help, I’m in danger</p>
                  <p className="small">Sent by victim</p>
                </div>
              </div>

              {/* Message from emergency service */}
              <div className="d-flex flex-row justify-content-start mb-3">
                <div
                  className="p-3 ms-3"
                  style={{
                    borderRadius: 15,
                    backgroundColor: "rgba(57, 192, 237, 0.2)",
                  }}
                >
                  <p className="small mb-0">Help, I’m in danger</p>
                  <p className="small">Sent by emergency service</p>
                </div>
              </div>

              {/* Input area */}
              <div className="form-outline mb-3">
                <textarea
                  className="form-control"
                  id="textAreaExample"
                  rows={4}
                  placeholder="Type your message"
                />
              </div>

              <div className="text-center">
                <button type="button" className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
