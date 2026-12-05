import { PRODUCT } from '../data/content'

export default function WebSocketGuide() {
  return (
    <section className="section setup" id="debug-websocket-traffic">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            How to debug WebSocket traffic in React Native on a physical device
          </h2>
          <p className="section-sub">
            React Native Spy shows incoming and outgoing WebSocket frames from Expo and bare React
            Native apps. You can inspect what the app sent, what the server returned, and when each
            frame arrived.
          </p>
        </div>
        <ol className="setup__card">
          <li>
            Install <a href={PRODUCT.repo + '/releases/latest'}>React Native Spy</a> on your
            computer. Connect your phone and computer to the same trusted local network.
          </li>
          <li>
            Open <strong>Project</strong> in the desktop app, select your React Native project,
            review the integration preview, and apply it. Reload your development app on the phone.
          </li>
          <li>
            Choose the connected device and open <strong>WebSocket</strong>. Trigger an action
            that sends a message, such as sending “Hello from my phone” in a test chat.
          </li>
          <li>
            Select the socket connection. Open the outgoing frame to inspect the message payload,
            then look for the incoming reply or acknowledgment. An acknowledgment appears only if
            the server sends one.
          </li>
        </ol>
        <p className="section-sub">
          If the device does not appear, check that the phone can reach your computer on port
          8097. For a physical phone, use your computer’s LAN IP address instead of localhost.
          Keep the debugger on a trusted network and use test data.
        </p>
      </div>
    </section>
  )
}
