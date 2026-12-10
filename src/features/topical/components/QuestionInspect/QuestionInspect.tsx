"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePathname } from "next/navigation";
import { memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { InspectProvider } from "../../context/InspectContext";
import { useTopicalApp } from "../../context/TopicalLayoutProvider";
import {
  InspectSidebarRef,
  InspectUltilityBarRef,
  QuestionInspectMainContentRef,
  QuestionInspectOpenState,
  QuestionInspectProps,
  QuestionInspectRef,
} from "../../types/components";
import InspectSidebar from "./InspectSidebar/InspectSidebar";
import QuestionAnnotationGuardDialog from "./QuestionAnnotationGuardDialog";
import QuestionInspectMainContent from "./QuestionInspectMainContent";

const sidebarProviderStyle = {
  "--sidebar-width": "299.6px",
  height: "inherit",
  minHeight: "inherit !important",
} as React.CSSProperties;

const QuestionInspect = memo(function QuestionInspect({
    currentQuery,
    partitionedTopicalData,
    listId,
    BETTER_AUTH_URL,
    sortParameters,
    setSortParameters,
    isInspectOpen: isInspectOpenProp,
    setIsInspectOpen: setIsInspectOpenProp,
    ref,
  }: QuestionInspectProps) {
    const pathname = usePathname();
    const pathNameRef = useRef(pathname);
    const { isCalculatorOpen } = useTopicalApp();
    const isHavingUnsafeChangesRef = useRef({
      answer: false,
      question: false,
      questionId: "",
    });
    const [isAnnotationGuardDialogOpen, setIsAnnotationGuardDialogOpen] = useState(false);

    const [internalInspectOpen, setInternalInspectOpen] = useState<QuestionInspectOpenState>({
      isOpen: false,
      questionId: "",
    });
    const isInspectOpen = isInspectOpenProp ?? internalInspectOpen;
    const setIsInspectOpen = setIsInspectOpenProp ?? setInternalInspectOpen;

    useImperativeHandle(
      ref,
      () => ({
        isInspectOpen,
        setIsInspectOpen,
      }),
      [isInspectOpen, setIsInspectOpen],
    );

    useEffect(() => {
      pathNameRef.current = pathname;
    }, [pathname]);

    useEffect(() => {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        if (
          isHavingUnsafeChangesRef.current["answer"] ||
          isHavingUnsafeChangesRef.current["question"]
        ) {
          e.preventDefault();
        }
      };

      window.addEventListener("beforeunload", handleBeforeUnload);

      return () => {
        window.removeEventListener("beforeunload", handleBeforeUnload);
      };
    }, []);

    const [currentTabThatContainsQuestion, setCurrentTabThatContainsQuestion] = useState(0);
    const [currentQuestionId, setCurrentQuestionId] = useState<string | undefined>(undefined);
    const [isInspectSidebarOpen, setIsInspectSidebarOpen] = useState(true);
    const isMobile = useIsMobile();
    const currentQuestionIndex = useMemo(() => {
      return (
        partitionedTopicalData?.[currentTabThatContainsQuestion]?.findIndex(
          (question) => question.id === currentQuestionId,
        ) ?? -1
      );
    }, [partitionedTopicalData, currentTabThatContainsQuestion, currentQuestionId]);

    const allQuestions = useMemo(() => {
      return partitionedTopicalData?.flat() ?? [];
    }, [partitionedTopicalData]);

    const sideBarInspectRef = useRef<InspectSidebarRef | null>(null);
    const inspectUltilityBarRef = useRef<InspectUltilityBarRef | null>(null);
    const questionInspectMainContentRef = useRef<QuestionInspectMainContentRef | null>(null);
    const navigationButtonsContainerRef = useRef<HTMLDivElement | null>(null);
    const isInputFocusedRef = useRef(false);
    const isCoolDownRef = useRef(false);
    const [isPendingClose, setIsPendingClose] = useState(false);

    const calculateTabThatQuestionResidesIn = useCallback(
      (questionId: string) => {
        if (!partitionedTopicalData) return 0;
        for (let i = 0; i < partitionedTopicalData.length; i++) {
          if (partitionedTopicalData[i]?.some((q) => q.id === questionId)) {
            return i;
          }
        }
        return 0;
      },
      [partitionedTopicalData],
    );

    // Syncs local state to the externally-controlled isInspectOpen prop when the
    // inspector is opened for a question.
    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
      if (isInspectOpen.isOpen && isInspectOpen.questionId) {
        setCurrentQuestionId(isInspectOpen.questionId);
        setCurrentTabThatContainsQuestion(
          calculateTabThatQuestionResidesIn(isInspectOpen.questionId),
        );
      }
    }, [isInspectOpen, calculateTabThatQuestionResidesIn]);
    /* eslint-enable react-hooks/set-state-in-effect */

    const handleOpenChange = useCallback(
      (open: boolean) => {
        if (!open) {
          if (
            isHavingUnsafeChangesRef.current["answer"] ||
            isHavingUnsafeChangesRef.current["question"] ||
            isAnnotationGuardDialogOpen
          ) {
            if (!isAnnotationGuardDialogOpen) {
              setIsAnnotationGuardDialogOpen(true);
            }
            setIsPendingClose(true);
            return;
          }
        }
        setIsInspectOpen({
          isOpen: open,
          questionId:
            currentQuestionId ??
            isInspectOpen.questionId ??
            partitionedTopicalData?.[0]?.[0]?.id ??
            "",
        });
      },
      [
        currentQuestionId,
        isInspectOpen.questionId,
        partitionedTopicalData,
        isAnnotationGuardDialogOpen,
        setIsInspectOpen,
      ],
    );

    useEffect(() => {
      if (!isPendingClose || isAnnotationGuardDialogOpen) {
        return;
      }
      setTimeout(() => {
        setIsPendingClose(false);
        handleOpenChange(false);
      }, 0);
    }, [isPendingClose, isAnnotationGuardDialogOpen, handleOpenChange]);

    const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
      questionInspectMainContentRef.current?.handleKeyboardNavigation?.(e);
    }, []);

    const handleKeyUp = useCallback(() => {
      isCoolDownRef.current = false;
    }, []);

    const handleInteractOutside = useCallback((e: Event) => {
      e.preventDefault();
    }, []);

    return (
      <>
        <QuestionAnnotationGuardDialog isOpen={isAnnotationGuardDialogOpen} />
        <Dialog open={isInspectOpen.isOpen} onOpenChange={handleOpenChange} modal={false}>
          {isInspectOpen.isOpen && <div className="fixed inset-0 z-100003 bg-black/50" />}
          <DialogContent
            className="dark:bg-accent flex h-[94dvh] w-[95vw] max-w-screen! flex-row items-center justify-center overflow-hidden p-0"
            showCloseButton={false}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onInteractOutside={handleInteractOutside}
          >
            <DialogHeader className="sr-only">
              <DialogTitle>Question and answer inspector</DialogTitle>
              <DialogDescription>
                View the question and answer for individual questions
              </DialogDescription>
            </DialogHeader>
            <InspectProvider
              value={{
                allQuestions,
                partitionedTopicalData,
                listId,
                BETTER_AUTH_URL,
                isOpen: isInspectOpen,
                setIsOpen: setIsInspectOpen,
                currentQuestionId,
                setCurrentQuestionId,
                currentQuestionIndex,
                currentTabThatContainsQuestion,
                currentView: "question",
                setCurrentView: (view) =>
                  questionInspectMainContentRef.current?.setCurrentView(view),
                isInspectSidebarOpen,
                setIsInspectSidebarOpen,
                sortParameters,
                setSortParameters,
                isAnnotationGuardDialogOpen,
                setIsAnnotationGuardDialogOpen,
                isInputFocusedRef,
                isHavingUnsafeChangesRef,
                inspectUltilityBarRef,
                navigationButtonsContainerRef,
                questionInspectMainContentRef,
                sideBarInspectRef,
                isCoolDownRef,
                calculateTabThatQuestionResidesIn,
                resetScrollPositions: () =>
                  questionInspectMainContentRef.current?.resetScrollPositions(),
              }}
            >
              <SidebarProvider
                onOpenChange={setIsInspectSidebarOpen}
                openMobile={isInspectSidebarOpen}
                onOpenChangeMobile={setIsInspectSidebarOpen}
                open={isInspectSidebarOpen}
                className="min-h-[inherit]!"
                style={sidebarProviderStyle}
              >
                <InspectSidebar ref={sideBarInspectRef} />
                <QuestionInspectMainContent ref={questionInspectMainContentRef} />
              </SidebarProvider>
            </InspectProvider>
          </DialogContent>
        </Dialog>
      </>
    );
});

QuestionInspect.displayName = "QuestionInspect";

export default QuestionInspect;
