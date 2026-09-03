import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class WorkspaceBoundary extends React.Component {
  state = { failed:false };
  static getDerivedStateFromError(){ return {failed:true}; }
  reset = () => { localStorage.removeItem("nf-session"); window.location.reload(); };
  render(){
    if(!this.state.failed) return this.props.children;
    return <div style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24}}>
      <div className="card" style={{maxWidth:480}}>
        <div className="eyebrow">WORKSPACE RECOVERY</div>
        <h1>Northstar needs a fresh local session.</h1>
        <p>Reset the local local development session and return to sign in.</p>
        <button className="btn primary" onClick={this.reset}>Reset workspace</button>
      </div>
    </div>;
  }
}
createRoot(document.getElementById("root")).render(<WorkspaceBoundary><App/></WorkspaceBoundary>);
