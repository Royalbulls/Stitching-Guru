import { Component, ChangeDetectionStrategy, signal, computed, effect, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LESSONS, Lesson, Step, TranslatedString } from './lesson.data';
import { ImageGeneratorService } from './image-generator.service';

type Language = 'en' | 'hi';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: [],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private imageGenerator = inject(ImageGeneratorService);

  lessons = signal<Lesson[]>(LESSONS);
  selectedLesson = signal<Lesson | null>(null);
  currentStepIndex = signal(0);
  isLessonStarted = signal(false);

  // Image Generation State
  imageStore = signal<Record<string, string>>({}); // key -> base64 string
  loadingImages = signal<Set<string>>(new Set()); // set of keys

  // Language and Translation Signals
  currentLanguage = signal<Language>('en');
  supportedLanguages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
  ];

  private translations = {
    en: {
      title: "Stitching",
      subtitle: "Guru",
      welcome: "Welcome to Your Stitching Journey!",
      selectProject: "Select a project below to get started.",
      steps: "Steps",
      startLearning: "Start Learning",
      materialsNeeded: "Materials Needed:",
      toolsRequired: "Tools Required:",
      startLesson: "Start Lesson",
      lessonSteps: "Lesson Steps",
      stepOf: "Step {current} of {total}",
      watchVideo: "Watch Video",
      downloadPattern: "Download Pattern",
      previous: "Previous",
      nextStep: "Next Step",
      finish: "Finish & Back to Courses"
    },
    hi: {
      title: "स्टिचिंग",
      subtitle: "गुरु",
      welcome: "आपकी सिलाई यात्रा में आपका स्वागत है!",
      selectProject: "शुरू करने के लिए नीचे एक प्रोजेक्ट चुनें।",
      steps: "चरण",
      startLearning: "सीखना शुरू करें",
      materialsNeeded: "आवश्यक सामग्री:",
      toolsRequired: "आवश्यक उपकरण:",
      startLesson: "पाठ शुरू करें",
      lessonSteps: "पाठ के चरण",
      stepOf: "चरण {current} / {total}",
      watchVideo: "वीडियो देखें",
      downloadPattern: "पैटर्न डाउनलोड करें",
      previous: "पिछला",
      nextStep: "अगला चरण",
      finish: "समाप्त करें और कोर्स पर वापस जाएं"
    }
  };

  uiText = computed(() => this.translations[this.currentLanguage()]);

  currentStep = computed<Step | null>(() => {
    const lesson = this.selectedLesson();
    if (!lesson) return null;
    return lesson.steps[this.currentStepIndex()];
  });

  progress = computed(() => {
    const lesson = this.selectedLesson();
    if (!lesson) return 0;
    return ((this.currentStepIndex() + 1) / lesson.steps.length) * 100;
  });

  constructor() {
    effect(() => {
      const step = this.currentStep();
      const lesson = this.selectedLesson();
      if (step && lesson) {
        const key = this.getImageKey(lesson, this.currentStepIndex());
        const prompt = this.getTranslated(step.imagePrompt, 'en');
        this.ensureImageIsLoaded(key, prompt);
      }
    });
  }

  async ngOnInit(): Promise<void> {
    // Pre-load cover images for the main screen sequentially to avoid rate limiting.
    for (const lesson of this.lessons()) {
      if (lesson.steps.length > 0) {
        const key = this.getImageKey(lesson, 0);
        const prompt = this.getTranslated(lesson.steps[0].imagePrompt, 'en');
        await this.ensureImageIsLoaded(key, prompt);
      }
    }
  }

  getImageKey(lesson: Lesson, stepIndex: number): string {
    return `${this.getTranslated(lesson.title, 'en')}-${stepIndex}`;
  }

  async ensureImageIsLoaded(key: string, prompt: string): Promise<void> {
    if (this.imageStore()[key] || this.loadingImages().has(key)) {
      return;
    }

    this.loadingImages.update(set => {
      set.add(key);
      return new Set(set);
    });

    try {
      const imageUrl = await this.imageGenerator.generateImage(prompt);
      this.imageStore.update(store => {
        store[key] = imageUrl;
        return { ...store };
      });
    } catch (error) {
      console.error(`Failed to generate image for key: ${key}`, error);
      // Optionally handle the error in the UI
    } finally {
      this.loadingImages.update(set => {
        set.delete(key);
        return new Set(set);
      });
    }
  }

  selectLesson(lesson: Lesson): void {
    this.selectedLesson.set(lesson);
    this.currentStepIndex.set(0);
    this.isLessonStarted.set(false);
  }

  backToCourses(): void {
    this.selectedLesson.set(null);
  }

  startLesson(): void {
    this.isLessonStarted.set(true);
  }

  nextStep(): void {
    const lesson = this.selectedLesson();
    if (lesson && this.currentStepIndex() < lesson.steps.length - 1) {
      this.currentStepIndex.update(i => i + 1);
    }
  }

  previousStep(): void {
    if (this.currentStepIndex() > 0) {
      this.currentStepIndex.update(i => i - 1);
    }
  }

  goToStep(index: number): void {
    const lesson = this.selectedLesson();
    if (lesson && index >= 0 && index < lesson.steps.length) {
      this.currentStepIndex.set(index);
    }
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
  }

  getTranslated(ts: TranslatedString, fallbackLang: Language = this.currentLanguage()): string {
    return ts[this.currentLanguage()] ?? ts[fallbackLang] ?? ts['en'];
  }
}