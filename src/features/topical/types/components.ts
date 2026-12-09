import { ValidCurriculum } from "@/constants/types";
import { WebViewerInstance } from "@pdftron/webviewer";
import { UseMutateFunction } from "@tanstack/react-query";
import { Dispatch, ReactNode, Ref, RefObject, SetStateAction } from "react";
import { Root } from "react-dom/client";
import {
  CurrentQuery,
  FilterData,
  SelectedQuestion,
  SortableTopicalItem,
  SortParameters,
  SubjectMetadata,
  TopicalData,
} from "./models";

export interface InfiniteScrollProps {
  next: () => unknown;
  hasMore: boolean;
  root?: Element | Document | null;
  isLoading?: boolean;
}

export type ExtendedIntersectionObserverInit = IntersectionObserverInit & {
  rootMarginTop?: number;
  rootMarginLeft?: number;
  rootMarginRight?: number;
  rootMarginBottom?: number;
};

export type QuestionInspectOpenState = {
  isOpen: boolean;
  questionId: string;
};

export interface QuestionInspectProps {
  partitionedTopicalData: SelectedQuestion[][] | undefined;
  currentQuery?: CurrentQuery;
  sortParameters?: SortParameters;
  setSortParameters?: Dispatch<SetStateAction<SortParameters>>;
  listId?: string;
  BETTER_AUTH_URL: string;
  isInspectOpen?: QuestionInspectOpenState;
  setIsInspectOpen?: Dispatch<SetStateAction<QuestionInspectOpenState>>;
  ref?: Ref<QuestionInspectRef | null>;
}

export type QuestionInspectViewMode = "question" | "answer" | "both";

export interface QuestionInspectRef {
  setIsInspectOpen: Dispatch<SetStateAction<QuestionInspectOpenState>>;
  isInspectOpen: QuestionInspectOpenState;
}

export interface AppUltilityBarProps {
  finishedQuestionsFilteredPartitionedData: SelectedQuestion[][] | undefined;
  ultilityRef: RefObject<HTMLDivElement | null>;
  isQuestionViewDisabled: boolean;
  setIsQuestionInspectOpen?: Dispatch<SetStateAction<QuestionInspectOpenState>>;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
  currentChunkIndex: number;
  setCurrentChunkIndex: Dispatch<SetStateAction<number>>;
  sortParameters: SortParameters;
  setSortParameters: Dispatch<SetStateAction<SortParameters>>;
  showFinishedQuestion: boolean;
  sideBarInsetRef: RefObject<HTMLDivElement | null>;
  filterUrl: string;
  setShowFinishedQuestion: Dispatch<SetStateAction<boolean>>;
  isExportModeEnabled: boolean;
  setIsExportModeEnabled: Dispatch<SetStateAction<boolean>>;
}

export interface AppUltilityBarRef {
  overflowScrollHandler: () => void;
}

export interface AppSidebarProps {
  [key: string]: any;
}

export interface FinishedTrackerProps {
  allQuestions: SelectedQuestion[];
  navigateToQuestion: (params: { questionId: string; scroll?: boolean }) => void;
}

export interface SecondaryMainContentProps {
  topicalData: SortableTopicalItem[] | null | undefined;
  isQuestionViewDisabled: boolean;
  BETTER_AUTH_URL: string;
  questionInspectRef: RefObject<QuestionInspectRef | null>;
  listId?: string;
  preContent?: ReactNode;
  breadcrumbContent: (props: any) => ReactNode;
  mainContent: ReactNode;
}

export interface InspectSidebarRef {
  handleNextQuestion(): void;
  handlePreviousQuestion(): void;
  navigateToQuestion(params: { questionId: string; scroll?: boolean }): void;
  isHandleNextQuestionDisabled: boolean;
  isHandlePreviousQuestionDisabled: boolean;
}

export interface InspectUltilityBarProps {
  [key: string]: any;
}

export interface InspectUltilityBarRef {
  overflowScrollHandler: () => void;
}

export interface QuestionInspectMainContentRef {
  resetScrollPositions: () => void;
  setCurrentView: (view: QuestionInspectViewMode) => void;
  handleKeyboardNavigation?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

export interface RecentQueryProps {
  setIsSearchEnabled: Dispatch<SetStateAction<boolean>>;
  currentQuery: CurrentQuery;
  setCurrentQuery: Dispatch<SetStateAction<CurrentQuery>>;
  setSelectedCurriculum: Dispatch<SetStateAction<ValidCurriculum>>;
  setSelectedSubject: Dispatch<SetStateAction<string>>;
  setSelectedTopic: Dispatch<SetStateAction<string[]>>;
  setSelectedYear: Dispatch<SetStateAction<string[]>>;
  setSelectedPaperType: Dispatch<SetStateAction<string[]>>;
  setSelectedSeason: Dispatch<SetStateAction<string[]>>;
  setIsSidebarOpen: (isSidebarOpen: boolean) => void;
}

export interface RecentQueryRef {
  mutateRecentQuery: UseMutateFunction<
    {
      deletedKey: string | undefined;
      lastSearch: Date | undefined;
      currentQueryKey: {
        curriculumId: string;
        subjectId: string;
      } & FilterData;
    },
    Error,
    {
      curriculumId: string;
      subjectId: string;
    } & FilterData,
    unknown
  >;
  isAddRecentQueryPending: boolean;
}

export type IsHavingUnsafeChangesRef = RefObject<{
  answer: boolean;
  question: boolean;
  questionId: string;
}>;

export interface BookmarkTriggerProps {
  question: SelectedQuestion;
  isBookmarkDisabled: boolean;
  badgeClassName?: string;
  triggerButtonClassName?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export interface BookmarkButtonProps {
  isAnnotationGuardDialogOpen?: boolean;
  setIsAnnotationGuardDialogOpen?: Dispatch<SetStateAction<boolean>>;
  question: SelectedQuestion;
  isBookmarkDisabled: boolean;
  isPopoverOpen?: boolean;
  setIsPopoverOpen?: (open: boolean) => void;
  setIsHovering?: (value: boolean) => void;
  popOverAlign?: "start" | "end";
  setShouldOpen?: (value: boolean) => void;
  listId?: string;
  badgeClassName?: string;
  popOverTriggerClassName?: string;
  triggerButtonClassName?: string;
  isInView: boolean;
  isHavingUnsafeChangesRef?: IsHavingUnsafeChangesRef;
}

export interface BookmarkButtonSharedProps {
  question: BookmarkButtonProps["question"];
  isBookmarkDisabled: boolean;
  badgeClassName?: string;
  triggerButtonClassName?: string;
  popOverTriggerClassName?: string;
  popOverAlign?: "start" | "center" | "end";
  listId: string | undefined;
  open: boolean;
  handleOpenChange: (value: boolean | ((prev: boolean) => boolean)) => void;
  setIsHovering?: (value: boolean) => void;
  setShouldOpen?: (value: boolean) => void;
  openUI: (e: React.MouseEvent) => void;
  isAnnotationGuardDialogOpen?: boolean;
  setIsAnnotationGuardDialogOpen?: Dispatch<SetStateAction<boolean>>;
  isHavingUnsafeChangesRef?: IsHavingUnsafeChangesRef;
}

export interface BookmarkListRef {
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
}

export interface PdfViewerWrapperHandle {
  [key: string]: any;
}

export interface AnnotatableImagesUpdaterProps {
  [key: string]: any;
}

export interface BreadcrumbContentProps {
  totalQuestions: number;
  finishedQuestions: number;
  [key: string]: any;
}

export interface AppMainContentProps {
  [key: string]: any;
}

export interface SecondaryAppSidebarProps {
  [key: string]: any;
}

export interface SecondaryAppUltilityBarProps {
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
  isQuestionViewDisabled: boolean;
  sideBarInsetRef: RefObject<HTMLDivElement | null>;
  fullPartitionedData: SelectedQuestion[][] | undefined;
  currentChunkIndex: number;
  setCurrentChunkIndex: Dispatch<SetStateAction<number>>;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
  isFilteredDisabled: boolean;
  sortParameters: SortParameters;
  isExportModeEnabled: boolean;
  setSortParameters: Dispatch<SetStateAction<SortParameters>>;
  setIsQuestionInspectOpen?: Dispatch<SetStateAction<QuestionInspectOpenState>>;
  isSidebarOpen: boolean;
}

export interface ExportReviewDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  questionsForExport: Set<string>;
  questionsForExportArray: string[];
  setQuestionsForExport: Dispatch<SetStateAction<Set<string>>>;
  setQuestionsForExportArray: Dispatch<SetStateAction<string[]>>;
  allQuestions: SelectedQuestion[];
}

export interface ExportSelectListProps {
  isOpen: boolean;
  canReorder: boolean;
  questionsForExportArray: string[];
  setQuestionsForExportArray: Dispatch<SetStateAction<string[]>>;
  filteredQuestions: SelectedQuestion[];
  toggleQuestion: (questionId: string) => void;
  currentlyPreviewQuestion: string | null;
  setCurrentlyPreviewQuestion: Dispatch<SetStateAction<string | null>>;
  allQuestions: SelectedQuestion[];
  questionsForExport: Set<string>;
  setIsMobilePreviewOpen: Dispatch<SetStateAction<boolean>>;
}

export interface BookmarkSearchInputProps {
  [key: string]: any;
}

export interface BookmarkListProps {
  [key: string]: any;
}

export interface BookmarkItemProps {
  [key: string]: any;
}

export interface BookmarkActionDialogsProps {
  [key: string]: any;
}

export interface QuestionHoverCardProps {
  [key: string]: any;
}

export interface BrowseMoreQuestionsProps {
  partitionedTopicalData: SelectedQuestion[][] | undefined;
  onQuestionClick: (questionId: string) => void;
  isBrowseMoreOpen: boolean;
  setIsBrowseMoreOpen: Dispatch<SetStateAction<boolean>>;
}

export interface AnnotatableInspectImageProps {
  [key: string]: any;
}

export interface AnnotatableInspectImagesHandle {
  [key: string]: any;
}

export interface InnitPdfProps {
  [key: string]: any;
}

export type UnsafeChangesState = {
  answer: boolean;
  question: boolean;
  questionId: string;
};
