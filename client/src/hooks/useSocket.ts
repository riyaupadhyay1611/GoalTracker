import { useContext, useEffect } from "react";
import { Socket } from "socket.io-client";
import { SocketContext } from "@/context/SocketContext";

export const useSocket = (): Socket | null => useContext(SocketContext);

/** Subscribe to a socket event for the lifetime of the component. */
export const useSocketEvent = <T = unknown>(event: string, handler: (payload: T) => void): void => {
  const socket = useSocket();

  useEffect(() => {
    if (!socket) return;
    socket.on(event, handler);
    return () => {
      socket.off(event, handler);
    };
  }, [socket, event, handler]);
};
