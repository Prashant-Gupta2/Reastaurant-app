import React, { Fragment } from 'react'
import ReactDOM from 'react-dom'

const Backdrop = (props) => {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
      style={{ zIndex: 1040 }}
      onClick={props.onClose}
    />
  )
}

const ModalOverlay = (props) => {
  return (
    <div
      className="position-fixed top-50 start-50 translate-middle bg-white rounded-4 shadow-lg p-4"
      style={{ zIndex: 1050, width: "90%", maxWidth: "600px" }}
    >
      {props.children}
    </div>
  )
}

const portalElement = document.getElementById("overlays");

function Modal(props) {
  return (
    <Fragment>
      {ReactDOM.createPortal(
        <Backdrop onClose={props.onClose} />,
        portalElement
      )}

      {ReactDOM.createPortal(
        <ModalOverlay>{props.children}</ModalOverlay>,
        portalElement
      )}
    </Fragment>
  )
}

export default Modal