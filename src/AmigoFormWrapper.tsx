import React, { useEffect, useRef } from 'react';
import 'zone.js'; // Required for Angular
import { createApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AmigoFormComponent, provideAmigoForm } from '@amigo/amigo-form-renderer';

interface AmigoFormWrapperProps {
  formId: string;
}

// Declare the custom element so TypeScript understands it
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'amigo-form': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export const AmigoFormWrapper: React.FC<AmigoFormWrapperProps> = ({ formId }) => {
  const containerRef = useRef<HTMLElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let isMounted = true;

    // Create the Angular application runtime
    createApplication({
      providers: [
        provideHttpClient(),
        provideAnimationsAsync(),
        provideAmigoForm({
          apiBaseUrl: '/api',
          submitActionBaseUrl: '/api',
          selectOptionsBaseUrl: '/api',
          endpoints: {
            getFormById: (id: string) => `/services/form-builder/forms/single-form/${id}`,
          },
        } as any)
      ]
    }).then(app => {
      if (!isMounted) {
        app.destroy();
        return;
      }
      appRef.current = app;
      
      try {
        // Bootstrap the component onto our container node
        const componentRef = app.bootstrap(AmigoFormComponent, containerRef.current!);
        
        // Set inputs correctly using setInput so Angular triggers ngOnChanges
        componentRef.setInput('formId', formId);

        // Listen for outputs
        componentRef.instance.submitted.subscribe((res: any) => {
          console.log("Form Submitted successfully:", res);
        });
        
        componentRef.instance.submitFailed.subscribe((err: any) => {
          console.error("Form Submit failed:", err);
        });

        // Trigger change detection to render with the input
        componentRef.changeDetectorRef.detectChanges();
      } catch (e) {
        console.error("Failed to bootstrap the AmigoFormComponent: ", e);
      }

    }).catch(err => {
      console.error('Failed to create Angular application:', err);
    });

    return () => {
      isMounted = false;
      if (appRef.current) {
        appRef.current.destroy();
      }
    };
  }, [formId]);

  // Render a custom tag that matches the Angular component's selector
  return <amigo-form ref={containerRef} style={{ display: 'block', width: '100%' }}></amigo-form>;
};
