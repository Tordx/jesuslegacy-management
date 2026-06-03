import { toast, ToastOptions } from "react-toastify";

const defaultOptions: ToastOptions = {
  position: "top-right",
  autoClose: 5000,
  theme: "colored",
};

const ToastContent = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => (
  <div>
    <div style={{ fontWeight: 600 }}>{title}</div>
    <div style={{ fontSize: "0.9rem" }}>{message}</div>
  </div>
);

type ToastType = "default" | "success" | "error" | "warning" | "info";

class Notify {
  private show(type: ToastType, title: string, message: string) {
    if (type === "default") {
      toast(<ToastContent title={title} message={message} />, defaultOptions);
    } else {
      toast[type](
        <ToastContent title={title} message={message} />,
        defaultOptions
      );
    }
  }

  basic(title: string, message: string) {
    this.show("default", title, message);
  }

  success(title: string, message: string) {
    this.show("success", title, message);
  }

  error(title: string, message: string) {
    this.show("error", title, message);
  }

  warning(title: string, message: string) {
    this.show("warning", title, message);
  }

  info(title: string, message: string) {
    this.show("info", title, message);
  }
}

export const notify = new Notify();