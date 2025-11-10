import UnauthorizedArt from "../assets/unauthorized.svg?react";

const UnAuthorized = () => {
  
  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen gap-12 py-8 ">
      <UnauthorizedArt className="h-[50vh] aspect-video" />
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-3xl font-medium text-center">
          You are not authorized
        </h1>
        <p className="text-xl text-center ">
          You tried to access a page you did not have prior authorization for.
        </p>
      </div>
    </div>
  );
};

export default UnAuthorized;
