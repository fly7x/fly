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
  currentQuery: CurrentQuery;
  setCurrentQuery: Dispatch<SetStateAction<CurrentQuery>>;
  setIsSearchEnabled: Dispatch<SetStateAction<boolean>>;
  filterUrl: string;
  isExportModeEnabled: boolean;
  mountedRef: RefObject<boolean>;
  searchParams: { [key: string]: string | string[] | undefined };
  setIsValidSearchParams: Dispatch<SetStateAction<boolean>>;
  isTopicalDataFetching: boolean;
  appUltilityBarRef: RefObject<AppUltilityBarRef | null>;
  recentQueryRef: RefObject<RecentQueryRef | null>;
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
  breadcrumbContent: (props: BreadcrumbContentProps) => ReactNode;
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
  isAnnotationGuardDialogOpen: boolean;
  setIsAnnotationGuardDialogOpen: Dispatch<SetStateAction<boolean>>;
  currentView: QuestionInspectViewMode;
  setCurrentView: (view: QuestionInspectViewMode) => void;
  currentQuestionData: SelectedQuestion | undefined;
  listId: string | undefined;
  navigationButtonsContainerRef: RefObject<HTMLDivElement | null>;
  sortParameters: SortParameters | undefined;
  setSortParameters: Dispatch<SetStateAction<SortParameters>> | undefined;
  isInspectSidebarOpen: boolean;
  setIsInspectSidebarOpen: Dispatch<SetStateAction<boolean>>;
  BETTER_AUTH_URL: string;
  sideBarInsetRef: RefObject<HTMLDivElement | null>;
  isHavingUnsafeChangesRef: IsHavingUnsafeChangesRef;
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
  instance: WebViewerInstance | null;
  exportAnnotations: () => Promise<string | null>;
  exportPdfWithAnnotations: () => Promise<Blob | null>;
  deleteAllAnnotations: () => void;
}

export interface AnnotatableImagesUpdaterProps {
  isMounted: boolean;
  elementRef: RefObject<HTMLDivElement | null>;
  elementRootRef: RefObject<Root | null>;
  typeOfView: "question" | "answer";
  isHavingUnsafeChangesRef: IsHavingUnsafeChangesRef;
  componentRef: RefObject<AnnotatableInspectImagesHandle | null>;
  setIsAnnotationGuardDialogOpen: Dispatch<SetStateAction<boolean>>;
  isAnnotationGuardDialogOpen: boolean;
  question: SelectedQuestion | undefined;
}

export interface BreadcrumbContentProps {
  totalQuestions?: number;
  finishedQuestions?: number;
  sortParameters: SortParameters;
  setSortParameters: Dispatch<SetStateAction<SortParameters>>;
  fullPartitionedData: SelectedQuestion[][] | undefined;
  currentChunkIndex: number;
  setCurrentChunkIndex: Dispatch<SetStateAction<number>>;
  isExportModeEnabled: boolean;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
}

export interface AppMainContentProps {
  isExportModeEnabled: boolean;
  setIsExportModeEnabled: Dispatch<SetStateAction<boolean>>;
  currentQuery: CurrentQuery;
  topicalData: { data: SelectedQuestion[]; isRateLimited: boolean } | undefined;
  isSearchEnabled: boolean;
  appUltilityBarRef: RefObject<AppUltilityBarRef | null>;
  isTopicalDataError: boolean;
  isTopicalDataFetching: boolean;
  isTopicalDataFetched: boolean;
  isValidSearchParams: boolean;
  BETTER_AUTH_URL: string;
  refetchTopicalData: () => unknown;
  mountedRef: RefObject<boolean>;
  searchParams: { [key: string]: string | string[] | undefined };
  sideBarInsetRef: RefObject<HTMLDivElement | null>;
  ultilityRef: RefObject<HTMLDivElement | null>;
  filterUrl: string;
}

export interface SecondaryAppSidebarProps {
  subjectMetadata: SubjectMetadata | null;
  currentFilter: SubjectMetadata | null;
  setCurrentFilter: Dispatch<SetStateAction<SubjectMetadata | null>>;
  isSidebarOpen: boolean;
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
  selectedCurriculumn: ValidCurriculum | null;
  selectedSubject: string | null;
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
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
  searchInputRef: RefObject<HTMLInputElement | null>;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export interface BookmarkListProps {
  setOpen: Dispatch<SetStateAction<boolean>>;
  question: SelectedQuestion;
  listId?: string;
  isAnnotationGuardDialogOpen?: boolean;
  setIsAnnotationGuardDialogOpen?: Dispatch<SetStateAction<boolean>>;
  isHavingUnsafeChangesRef?: IsHavingUnsafeChangesRef;
}

export interface BookmarkItemProps {
  listName: string;
  listId: string;
  visibility: "public" | "private";
  question: SelectedQuestion;
  chosenBookmarkList: Set<string>;
}

export interface BookmarkActionDialogsProps {
  question: SelectedQuestion;
  listId?: string;
  searchInputRef: RefObject<HTMLInputElement | null>;
  chosenBookmarkList: Set<string>;
  isHavingUnsafeChangesRef?: IsHavingUnsafeChangesRef;
  isAnnotationGuardDialogOpen?: boolean;
  setIsAnnotationGuardDialogOpen?: Dispatch<SetStateAction<boolean>>;
}

export interface QuestionHoverCardProps {
  question: SelectedQuestion;
  isThisTheCurrentQuestion: boolean;
  navigateToQuestion: (params: {
    questionId: string;
    scroll?: boolean;
    showAnnotationGuard?: boolean;
  }) => void;
  isMobileDevice: boolean;
  listId?: string;
  isInspectSidebarOpen: boolean;
  resetScrollPositions: () => void;
  isHavingUnsafeChangesRef?: IsHavingUnsafeChangesRef;
  setIsAnnotationGuardDialogOpen?: Dispatch<SetStateAction<boolean>>;
  isAnnotationGuardDialogOpen?: boolean;
  setCurrentQuestionId?: Dispatch<SetStateAction<string | undefined>>;
}

export interface BrowseMoreQuestionsProps {
  partitionedTopicalData: SelectedQuestion[][] | undefined;
  onQuestionClick: (questionId: string) => void;
  isBrowseMoreOpen: boolean;
  setIsBrowseMoreOpen: Dispatch<SetStateAction<boolean>>;
}

export interface AnnotatableInspectImageProps {
  question: SelectedQuestion | undefined;
  isSessionFetching: boolean;
  userName: string | undefined;
  typeOfView: "question" | "answer";
  setIsCalculatorOpen: Dispatch<SetStateAction<boolean>>;
  isCalculatorOpen: boolean;
  imageTheme: "light" | "dark";
  initialXfdf?: string | null;
  isSavedActivitiesLoading: boolean;
  isSavedActivitiesError: boolean;
  onSaveAnnotations: (
    data: { questionId: string; questionXfdf?: string; answerXfdf?: string },
    callbacks?: { onSuccess?: () => void },
  ) => void;
  isHavingUnsafeChangesRef: IsHavingUnsafeChangesRef;
  isAnnotationGuardDialogOpen: boolean;
  isSavingAnnotations: boolean;
  isAuthenticated: boolean;
}

export interface AnnotatableInspectImagesHandle {
  isEditMode: boolean;
}

export interface InnitPdfProps {
  pdfBlob: Blob;
  pdfViewerRef: RefObject<PdfViewerWrapperHandle | null>;
  pdfViewerElementRef: RefObject<HTMLDivElement | null>;
  pdfViewerRootRef: RefObject<Root | null>;
  onDocumentLoaded?: () => void;
  onUnmount?: () => void;
  author: string | undefined;
  fileName: string;
  initialXfdf?: string | null;
  onAnnotationsChanged?: (xfdf: string) => void;
}

export type UnsafeChangesState = {
  answer: boolean;
  question: boolean;
  questionId: string;
};
