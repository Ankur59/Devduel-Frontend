"use client";

import { ChevronLeft, Play, Upload, User } from "lucide-react";
import { Button } from "../ui/button";
import "ldrs/react/Orbit.css";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { PulseLoader } from "react-spinners";

interface NavigationBarProps {
  onBackClick?: () => void;
  onMenuClick?: () => void;
  onNavigateLeft?: () => void;
  onNavigateRight?: () => void;
  onShuffleClick?: () => void;
  onPlayClick?: () => void;
  onSubmitClick?: () => void;
  onShareClick?: () => void;
  onDatabaseClick?: () => void;
  onSettingsClick?: () => void;
  onNotificationsClick?: () => void;
  onUserClick?: () => void;
  onPremiumClick?: () => void;
  isRunning: boolean;
  isSubmitting: boolean;
}

export function NavigationBar({
  onBackClick,
  onPlayClick,
  onSubmitClick,
  onUserClick,
  onPremiumClick,
  isRunning,
  isSubmitting,
}: NavigationBarProps) {
  return (
    <nav className="flex items-center justify-between px-7 py-1 bg-[#0F0F0F] text-white">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          // size="lg"
          onClick={onBackClick}
          className="text-gray-300 hover:text-white hover:bg-gray-800 p-0"
        >
          <ChevronLeft
            className="text-white"
            style={{ width: "26px", height: "64px", strokeWidth: 1 }}
          />
        </Button>

        {/* <Button
          variant="ghost"
          size="sm"
          onClick={onMenuClick}
          className="text-gray-300 hover:text-white hover:bg-gray-800 p-1.5"
        >
          <Menu className="h-4 w-4" />
        </Button> */}
        {/* 
        <span className="text-sm font-medium text-gray-200 px-2">
          Problem List
        </span> */}

        {/* <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onNavigateLeft}
            className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5"
          >
            <ChevronLeft className="h-3 w-3" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onNavigateRight}
            className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5"
          >
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div> */}

        {/* <Button
          variant="ghost"
          size="sm"
          onClick={onShuffleClick}
          className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5"
        >
          <Shuffle className="h-4 w-4" />
        </Button> */}
      </div>

      {/* Center Section */}
      <div className="flex items-center px-4  py-2 gap-1">
        <div className="bg-[#333333] rounded flex px-0.7 py-0.5">
          <Button
            disabled={isRunning}
            variant="ghost"
            size="sm"
            onClick={onPlayClick}
            className="text-gray-300 hover:text-white hover:bg-gray-800 p-1.5 [&_svg]:h-40 [&_svg]:w-40"
          >
            {isRunning ? (
              <PulseLoader color="white" size={6} speedMultiplier={1} />
            ) : (
              <Play className="h-5 w-10" />
            )}
          </Button>
        </div>
        <div className="bg-[#333333] rounded flex px-0.7 py-0.5 gap-1">
          {" "}
          <Button
            asChild
            variant="ghost"
            disabled={isSubmitting}
            size="sm"
            onClick={onSubmitClick}
            className="text-green-400 hover:text-green-300 hover:bg-gray-800 px-3 py-1.5 text-sm gap-0.5 font-medium"
          >
            {isSubmitting ? (
              <PulseLoader color="white" size={6} speedMultiplier={1} />
            ) : (
              <span className="flex ">
                <Upload className="h-5 w-100 mr-1.5" />
                <span>Submit</span>
              </span>
            )}
          </Button>
        </div>

        {/* <Button
          variant="ghost"
          size="sm"
          onClick={onShareClick}
          className="text-gray-300 hover:text-white hover:bg-gray-800 p-1.5"
        >
          <Share2 className="h-4 w-4" />
        </Button> */}
        {/* 
        <Button
          variant="ghost"
          size="sm"
          onClick={onDatabaseClick}
          className="text-gray-300 hover:text-white hover:bg-gray-800 p-1.5"
        >
          <Database className="h-4 w-4" />
        </Button> */}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* <div className="text-xs text-gray-400 font-mono px-2">9B</div> */}

        {/* <Button
          variant="ghost"
          size="sm"
          onClick={onSettingsClick}
          className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5"
        >
          <Settings className="h-4 w-4" />
        </Button> */}

        {/* <Button
          variant="ghost"
          size="sm"
          onClick={onNotificationsClick}
          className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5 relative"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            0
          </span>
        </Button> */}

        <Button
          variant="ghost"
          size="sm"
          onClick={onUserClick}
          className="text-gray-400 hover:text-white hover:bg-gray-800 p-1"
        >
          {/* <Avatar className="h-6 w-6">
            <AvatarImage src="/diverse-user-avatars.png" />
            <AvatarFallback className="bg-gray-700 text-gray-300 text-xs">
              <User className="h-3 w-3" />
            </AvatarFallback>
          </Avatar> */}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onPremiumClick}
          className="text-(--yellow) font-typo tracking-wide bg-[#3A2C1A] hover:text-(--yellow) px-2 py-1.5 text-md font-medium"
          style={{ fontFamily: "Typo, system-ui, sans-serif" }}
        >
          Premium
        </Button>
      </div>
    </nav>
  );
}
