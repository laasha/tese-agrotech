# Graph Report - თესე-_-tese (3)  (2026-06-22)

## Corpus Check
- 137 files · ~33,704 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 490 nodes · 871 edges · 42 communities (38 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8dcaac43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 23|Community 23]]

## God Nodes (most connected - your core abstractions)
1. `FormStateData` - 18 edges
2. `Consultation` - 16 edges
3. `ImageFile` - 14 edges
4. `App()` - 10 edges
5. `useToast()` - 9 edges
6. `XIcon()` - 9 edges
7. `getAuthHeaders()` - 8 edges
8. `WeatherData` - 8 edges
9. `PhotoAnalysisResult` - 8 edges
10. `User` - 7 edges

## Surprising Connections (you probably didn't know these)
- `CalendarProps` --references--> `Consultation`  [EXTRACTED]
  frontend/components/Calendar.tsx → frontend/types.ts
- `ConsultationHistoryProps` --references--> `Consultation`  [EXTRACTED]
  frontend/components/ConsultationHistory.tsx → frontend/types.ts
- `get_gemini_model()` --calls--> `Exception`  [INFERRED]
  backend/services/gemini_service.py → backend/main.py
- `App()` --calls--> `useToast()`  [EXTRACTED]
  frontend/App.tsx → frontend/components/ToastManager.tsx
- `App()` --calls--> `getMe()`  [EXTRACTED]
  frontend/App.tsx → frontend/services/authService.ts

## Import Cycles
- None detected.

## Communities (42 total, 4 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (45): ConsultationFormProps, LocationTab, steps, FileUploader(), FileUploaderProps, PhotoAnalysisComponentProps, StepDetails(), StepDetailsProps (+37 more)

### Community 1 - "Community 1"
Cohesion: 0.06
Nodes (20): Accordion(), AccordionContext, AccordionContextType, AccordionItem(), AccordionItemProps, AccordionProps, ReportModalProps, SearchableSelectProps (+12 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (45): Consultation, User, Session, User, Request, Session, User, Session (+37 more)

### Community 3 - "Community 3"
Cohesion: 0.10
Nodes (17): ConsultationForm(), LiveDiagnosis(), LiveDiagnosisProps, Status, toastConfig, ToastContext, ToastContextType, useToast() (+9 more)

### Community 4 - "Community 4"
Cohesion: 0.10
Nodes (21): AiResponseProps, CameraCaptureProps, Chat(), ChatProps, useSpeechRecognition(), Footer(), InitialReportBubble(), InitialReportBubbleProps (+13 more)

### Community 5 - "Community 5"
Cohesion: 0.10
Nodes (15): ConsultationTrendChartProps, COLORS, CropDistributionChart(), CropDistributionChartProps, AnalyticsDashboardProps, ProfileProps, ConsultationContext, ConsultationContextType (+7 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (35): AiProcessingView(), analysisSteps, AppNavProps, AppTab, Header(), HeaderProps, NotificationsDropdownProps, PaymentFormProps (+27 more)

### Community 7 - "Community 7"
Cohesion: 0.09
Nodes (18): AuthModalProps, ErrorBoundary, Props, State, GlassCard(), GlassCardProps, ToastProvider(), AuthContext (+10 more)

### Community 8 - "Community 8"
Cohesion: 0.10
Nodes (17): ImagePreviewModalProps, Modal(), ModalProps, PlantSelectorProps, ALL_PLANTS, ARTICLES_DATA, BADGE_DEFINITIONS, CALENDAR_TASK_TEMPLATES (+9 more)

### Community 9 - "Community 9"
Cohesion: 0.14
Nodes (8): CalendarProps, plans, PricingProps, CalendarTask, CalendarDaysIcon(), CheckIcon(), InfoIcon(), ZapIcon()

### Community 10 - "Community 10"
Cohesion: 0.12
Nodes (10): ConsultationHistoryProps, ImagePreviewModal(), OnboardingWizardProps, steps, SkeletonLoader(), SkeletonLoaderProps, BookOpenIcon(), ClipboardListIcon() (+2 more)

### Community 11 - "Community 11"
Cohesion: 0.18
Nodes (6): CropData, DiseaseData, formatCropContext(), GEORGIAN_CROPS, GEORGIAN_DISEASES, getDiseasesForCrop()

### Community 12 - "Community 12"
Cohesion: 0.29
Nodes (6): Any, global_exception_handler(), Request, Exception, generate_advice(), get_gemini_model()

### Community 23 - "Community 23"
Cohesion: 0.22
Nodes (7): CloudyIcon(), RainyIcon(), SnowyIcon(), SunIcon(), ThunderstormIcon(), WeatherIcon(), WeatherIconProps

## Knowledge Gaps
- **77 isolated node(s):** `Request`, `Config`, `OAuth2PasswordRequestForm`, `Request`, `Session` (+72 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Consultation` connect `Community 5` to `Community 0`, `Community 1`, `Community 4`, `Community 6`, `Community 9`, `Community 10`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `FormStateData` connect `Community 0` to `Community 4`, `Community 5`, `Community 6`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `ImageFile` connect `Community 4` to `Community 0`, `Community 3`, `Community 6`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **What connects `Request`, `Config`, `OAuth2PasswordRequestForm` to the rest of the system?**
  _78 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05789235639981909 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.06387921022067364 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.06821480406386067 - nodes in this community are weakly interconnected._