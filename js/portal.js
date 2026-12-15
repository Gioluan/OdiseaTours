/* === CLIENT PORTAL MODULE === */
const Portal = {
  tourId: null,
  tourData: null,
  currentSection: 'overview',
  _messageListener: null,
  _lang: sessionStorage.getItem('portal_lang') || 'en',
  _portalMode: 'tour',  // 'tour' (full access) or 'family' (scoped)
  _familyId: null,
  _familyData: null,
  _messageTab: 'private', // 'private' (talk to Odisea) or 'announcements'
  _allMessages: [],
  _flightData: null,
  _translations: {
    en: {
      overview: 'Overview', itinerary: 'Itinerary', documents: 'Documents',
      passengers: 'Passengers', roomPlan: 'Room Plan', messages: 'Messages',
      formsConsent: 'Forms & Consent', feedback: 'Feedback', payments: 'Payments',
      signOut: 'Sign Out', daysToGo: 'days to go', departingToday: 'Departing today!',
      tourInProgress: 'Tour in progress', dates: 'Dates', duration: 'Duration',
      group: 'Group', groupSize: 'Group Size', nights: 'nights', travelers: 'travelers',
      tourOperator: 'Tour Operator', payment: 'Payment', payByCard: 'Pay by Card',
      payViaWise: 'Pay via Wise', paymentLinks: 'Use the links below to make a payment for this tour.',
      dayPlanned: 'days planned', whatsIncluded: "What's Included",
      itinBeingPrepared: 'The itinerary is being prepared. Check back soon!',
      downloadDocs: 'Download tour documents and files', noDocsYet: 'No documents uploaded yet. Check back later!',
      filesAvailable: 'files available', registerTravelers: 'Register travelers for this tour',
      registered: 'registered', ofExpected: 'of', expected: 'expected',
      addPassenger: 'Add Passenger', noPassengers: 'No passengers registered yet. Be the first to register!',
      registerPassenger: 'Register Passenger', editPassenger: 'Edit Passenger',
      firstName: 'First Name', lastName: 'Last Name', dateOfBirth: 'Date of Birth',
      nationality: 'Nationality', passportNumber: 'Passport Number', passportExpiry: 'Passport Expiry',
      role: 'Role', player: 'Player/Student', sibling: 'Sibling', adult: 'Adult/Parent',
      familyGroup: 'Family / Group Name', dietary: 'Dietary Requirements',
      medical: 'Medical Info', emergencyContact: 'Emergency Contact', save: 'Save',
      cancel: 'Cancel', remove: 'Remove', edit: 'Edit',
      enterCode: 'Enter your access code to view your tour',
      accessCode: 'ACCESS CODE', continue: 'Continue', invalidCode: 'Invalid access code. Please check and try again.',
      enterAccessCode: 'Please enter an access code.',
      firebaseError: 'Firebase not configured. Contact your tour operator.',
      yourDayByDay: 'Your day-by-day schedule',
      sendMessage: 'Send', typeMessage: 'Type a message...', noMessages: 'No messages yet. Send one to get started!',
      submitFeedback: 'Submit Feedback', feedbackThanks: 'Thank you for your feedback!',
      overallExperience: 'Overall Experience', comments: 'Comments',
      roomAssignments: 'Room assignments for your tour', noRoomPlan: 'Room plan is being prepared.',
      unassigned: 'Unassigned',
      familyTravelers: 'Your Travelers', registerFamilyTravelers: 'Register your family travelers',
      announcements: 'Announcements', privateChat: 'Message Odisea Tours',
      familyMessagesDesc: 'Write to us here: only your family and Odisea Tours see this conversation.',
      clubMessagesDesc: 'Write to Odisea Tours here. Families do not see this conversation.',
      msgSendFailed: 'Your message could not be sent. Please check your connection and try again.',
      flightsSaveFailed: 'Flight details could not be saved. Please check your connection and try again.',
      contactUs: 'Questions? Send us a message here, or email', sendUsMessage: 'Send us a message',
      formsTitle: 'Forms & Consent', formsIntro: 'Please review and sign the required forms below',
      formsBefore: 'before', signed: 'Signed', pending: 'Pending', signedBy: 'Signed by', signedOn: 'on',
      agree: 'I agree to the above', signerName: 'Full name of the person signing', signerPlaceholder: 'First and last name',
      signBelow: 'Sign below with your finger or mouse:', clear: 'Clear', submit: 'Submit',
      waiverAgree: 'I am the parent or legal guardian of the minors listed above and I have read and agree to this waiver on their behalf.',
      waiverMinors: 'Minors covered by this waiver', waiverNoMinors: 'Register your travelers first (Passengers section): the waiver lists every player and sibling under 18 by name.',
      formFor: 'For', checkBoxFirst: 'Please tick the agreement box first.', signFirst: 'Please sign in the signature area.',
      typeFullName: 'Please type your first and last name.', saveConsentFailed: 'The form could not be saved. Please try again.',
      itinDraftTitle: 'Provisional itinerary',
      itinDraftNote: 'This is a draft programme: times, the order of the days and some activities may still change (club and tournament schedules, venue availability). We will confirm the final itinerary closer to the trip.',
      daysNights: 'days', flightsIntro: 'Airport transfers are included on the arrival and departure days of the tour only.',
      groupArrivalDay: 'Group arrival day', groupDepartureDay: 'Group departure day',
      arriveEarlier: 'We are arriving on an earlier date (own arrangements)',
      arriveEarlierNote: 'No problem. The group airport transfer runs on the arrival day only, so we will let you know where and when to meet the group that day. Please still enter your flight below.',
      leaveLater: 'We are leaving on a later date (own arrangements)',
      leaveLaterNote: 'No problem. The group airport transfer runs on the departure day only, so please organise your own way to the airport. Please still enter your flight below.',
      yourArrivalDate: 'Your arrival date', yourDepartureDate: 'Your departure date',
      passportValidUntil: 'Spain needs the passport valid at least 3 months after you leave, so until at least',
      passportsTooSoon: 'Spain requires every passport to be valid until at least',
      chatWithOperator: 'Chat with your tour operator',
      announcementsReadOnly: 'Announcements are read-only. Switch to Private Chat to send a message.',
      announcement: 'Announcement',
      flights: 'Flights', flightDetails: 'Flight Details', arrivalFlight: 'Arrival Flight',
      returnFlight: 'Return Flight', flightNumber: 'Flight Number', airline: 'Airline',
      departureAirport: 'Departure Airport', arrivalAirport: 'Arrival Airport',
      departureTime: 'Departure Time', arrivalTime: 'Arrival Time', terminal: 'Terminal',
      flightNotes: 'Notes', flightDate: 'Date', submitFlights: 'Save Flight Details',
      flightsSubmitted: 'Submitted', flightsSaved: 'Flight details saved successfully!',
      flightsNotSubmitted: 'Not yet submitted',
      checklistTitle: 'Trip Preparation', checklistDesc: 'Track your progress before departure',
      clTravelersRegistered: 'All travelers registered', clPassportDetails: 'Passport details complete',
      clFlightDetails: 'Flight details submitted', clEmergencyContacts: 'Emergency contacts provided',
      clDietaryRequirements: 'Dietary requirements noted', clPaymentComplete: 'Payment complete',
      clFormsSigned: 'Forms & consent signed', clItemsComplete: 'items complete',
      terms: 'Terms & Conditions', termsTitle: 'Terms & Conditions',
      termsIntro: 'By booking a tour with Odisea Tours, you agree to the following terms and conditions. Please read them carefully before confirming your reservation.',
      termsBooking: 'Booking & Confirmation',
      termsBookingP1: 'A booking is confirmed once the required deposit has been received by Odisea Tours. A confirmation email with your tour details and access code will be sent upon receipt of payment.',
      termsBookingP2: 'All travelers must be registered through the client portal with accurate passport and personal details. Odisea Tours is not responsible for issues arising from incorrect information provided by the client.',
      termsPayment: 'Payment Terms',
      termsPaymentP1: 'A non-refundable deposit is required at the time of booking to secure your reservation. The deposit amount will be specified in your invoice.',
      termsPaymentP2: 'The remaining balance must be paid in full by the due date indicated on your invoice. Failure to pay by the due date may result in cancellation of your booking.',
      termsPaymentP3: 'Payments can be made via bank transfer or the payment methods provided in your client portal.',
      termsCancellation: 'Cancellation Policy',
      termsCancellationP1: 'The deposit paid at the time of booking is non-refundable.',
      termsCancellationP2: 'Cancellations are subject to the following refund schedule based on the number of days before the departure date. Refunds apply only to payments made beyond the non-refundable deposit:',
      termsCancellationTier1: '90 or more days before departure — 75% refund',
      termsCancellationTier2: '60 to 89 days before departure — 50% refund',
      termsCancellationTier3: '30 to 59 days before departure — 25% refund',
      termsCancellationTier4: 'Less than 30 days before departure — no refund',
      termsCancellationP3: 'All cancellation requests must be submitted in writing via email. The cancellation date is the date the written request is received by Odisea Tours.',
      termsCancellationP4: 'In the unlikely event that Odisea Tours is unable to operate a tour due to unforeseen circumstances, we will work directly with each group to find the best possible solution, which may include rebooking to alternative dates, applying credit toward a future tour, or arranging a partial or full refund at Odisea Tours\u2019 discretion.',
      termsChanges: 'Changes & Modifications',
      termsChangesP1: 'Odisea Tours reserves the right to make changes to the itinerary, accommodation, or services if necessary due to circumstances beyond our control (weather, availability, safety, etc.).',
      termsChangesActivities: 'Activities, training sessions, matches, stadium tours, visits and tickets are subject to availability. If any of them is not available at the time of booking, or is cancelled or rescheduled by the provider (clubs, LaLiga, venues or local authorities), Odisea Tours will replace it with an activity of the same or higher quality. These substitutions are part of the service and do not give rise to any refund or compensation.',
      termsChangesP2: 'If any other significant change affects the tour, clients will be notified as early as possible and offered an alternative arrangement or refund where applicable.',
      termsChangesP3: 'Client-requested changes to bookings (dates, names, services) are subject to availability and may incur additional fees.',
      termsTravel: 'Travel Requirements',
      termsTravelP1: 'It is the responsibility of each traveler to ensure they have valid travel documents (passport, visa, etc.) for the duration of the trip. Odisea Tours is not liable for denied boarding or entry due to insufficient documentation.',
      termsTravelP2: 'Odisea Tours strongly recommends that all travelers obtain comprehensive travel insurance covering cancellation, medical emergencies, luggage loss, and repatriation.',
      termsLiability: 'Liability',
      termsLiabilityP1: 'Odisea Tours acts as an organizer and intermediary between clients and third-party service providers (hotels, transport companies, activity providers). We are not liable for any injury, loss, damage, or delay caused by these third parties.',
      termsLiabilityP2: 'Odisea Tours is not responsible for events beyond our control, including but not limited to natural disasters, pandemics, strikes, political unrest, or travel restrictions imposed by governments.',
      termsConduct: 'Code of Conduct',
      termsConductP1: 'All travelers are expected to behave responsibly and respectfully throughout the tour. Odisea Tours reserves the right to remove any participant whose behavior disrupts the group or endangers others, without refund.',
      termsContact: 'Contact',
      termsContactP1: 'For any questions regarding these terms, please contact your tour operator through the messages section of your client portal or via the contact details provided in your booking confirmation.',
      termsLastUpdated: 'Last updated'
    },
    es: {
      overview: 'Resumen', itinerary: 'Itinerario', documents: 'Documentos',
      passengers: 'Pasajeros', roomPlan: 'Habitaciones', messages: 'Mensajes',
      formsConsent: 'Formularios', feedback: 'Opiniones', payments: 'Pagos',
      signOut: 'Cerrar Sesion', daysToGo: 'dias restantes', departingToday: 'Sale hoy!',
      tourInProgress: 'Tour en curso', dates: 'Fechas', duration: 'Duracion',
      group: 'Grupo', groupSize: 'Tamano del Grupo', nights: 'noches', travelers: 'viajeros',
      tourOperator: 'Operador Turistico', payment: 'Pago', payByCard: 'Pagar con Tarjeta',
      payViaWise: 'Pagar con Wise', paymentLinks: 'Usa los enlaces de abajo para realizar un pago.',
      dayPlanned: 'dias planificados', whatsIncluded: 'Que Incluye',
      itinBeingPrepared: 'El itinerario se esta preparando. Vuelve pronto!',
      downloadDocs: 'Descarga documentos del tour', noDocsYet: 'No hay documentos todavia. Vuelve mas tarde!',
      filesAvailable: 'archivos disponibles', registerTravelers: 'Registra viajeros para este tour',
      registered: 'registrados', ofExpected: 'de', expected: 'esperados',
      addPassenger: 'Agregar Pasajero', noPassengers: 'No hay pasajeros registrados. Se el primero!',
      registerPassenger: 'Registrar Pasajero', editPassenger: 'Editar Pasajero',
      firstName: 'Nombre', lastName: 'Apellido', dateOfBirth: 'Fecha de Nacimiento',
      nationality: 'Nacionalidad', passportNumber: 'Numero de Pasaporte', passportExpiry: 'Vencimiento Pasaporte',
      role: 'Rol', player: 'Jugador/Estudiante', sibling: 'Hermano/a', adult: 'Adulto/Padre',
      familyGroup: 'Familia / Grupo', dietary: 'Requisitos Dieteticos',
      medical: 'Info Medica', emergencyContact: 'Contacto de Emergencia', save: 'Guardar',
      cancel: 'Cancelar', remove: 'Eliminar', edit: 'Editar',
      enterCode: 'Ingresa tu codigo de acceso para ver tu tour',
      accessCode: 'CODIGO DE ACCESO', continue: 'Continuar', invalidCode: 'Codigo invalido. Verifica e intenta de nuevo.',
      enterAccessCode: 'Por favor ingresa un codigo de acceso.',
      firebaseError: 'Firebase no configurado. Contacta a tu operador.',
      yourDayByDay: 'Tu horario dia a dia',
      sendMessage: 'Enviar', typeMessage: 'Escribe un mensaje...', noMessages: 'No hay mensajes. Envia uno para comenzar!',
      submitFeedback: 'Enviar Opinion', feedbackThanks: 'Gracias por tu opinion!',
      overallExperience: 'Experiencia General', comments: 'Comentarios',
      roomAssignments: 'Asignacion de habitaciones', noRoomPlan: 'El plan de habitaciones se esta preparando.',
      unassigned: 'Sin asignar',
      familyTravelers: 'Tus Viajeros', registerFamilyTravelers: 'Registra los viajeros de tu familia',
      announcements: 'Anuncios', privateChat: 'Escribir a Odisea Tours',
      familyMessagesDesc: 'Escribenos aqui: solo tu familia y Odisea Tours ven esta conversacion.',
      clubMessagesDesc: 'Escribe a Odisea Tours aqui. Las familias no ven esta conversacion.',
      msgSendFailed: 'No se pudo enviar tu mensaje. Revisa tu conexion e intentalo de nuevo.',
      flightsSaveFailed: 'No se pudieron guardar los datos de vuelo. Revisa tu conexion e intentalo de nuevo.',
      contactUs: 'Preguntas? Envianos un mensaje aqui, o escribe a', sendUsMessage: 'Envianos un mensaje',
      formsTitle: 'Formularios y Consentimientos', formsIntro: 'Revisa y firma los formularios siguientes',
      formsBefore: 'antes del', signed: 'Firmado', pending: 'Pendiente', signedBy: 'Firmado por', signedOn: 'el',
      agree: 'Acepto lo anterior', signerName: 'Nombre completo de quien firma', signerPlaceholder: 'Nombre y apellido',
      signBelow: 'Firma abajo con el dedo o el raton:', clear: 'Borrar', submit: 'Enviar',
      waiverAgree: 'Soy el padre, la madre o el tutor legal de los menores indicados arriba, he leido esta autorizacion y la acepto en su nombre.',
      waiverMinors: 'Menores incluidos en esta autorizacion', waiverNoMinors: 'Primero registra a tus viajeros (seccion Pasajeros): la autorizacion incluye por nombre a cada jugador y hermano menor de 18.',
      formFor: 'Para', checkBoxFirst: 'Marca primero la casilla de aceptacion.', signFirst: 'Firma en el recuadro de firma.',
      typeFullName: 'Escribe tu nombre y apellido.', saveConsentFailed: 'No se pudo guardar el formulario. Intentalo de nuevo.',
      legalEnglishNote: 'El texto legal de los formularios esta en ingles, que es la version valida.',
      itinDraftTitle: 'Itinerario provisional',
      itinDraftNote: 'Este es un programa provisional: los horarios, el orden de los dias y algunas actividades pueden cambiar (calendarios del club y del torneo, disponibilidad de instalaciones). Confirmaremos el itinerario final mas cerca del viaje.',
      daysNights: 'dias', flightsIntro: 'Los traslados al aeropuerto estan incluidos solo en los dias de llegada y salida del grupo.',
      groupArrivalDay: 'Dia de llegada del grupo', groupDepartureDay: 'Dia de salida del grupo',
      arriveEarlier: 'Llegamos antes (por nuestra cuenta)',
      arriveEarlierNote: 'Sin problema. El traslado del grupo desde el aeropuerto es solo el dia de llegada, asi que os diremos donde y a que hora uniros al grupo ese dia. Indica igualmente tu vuelo abajo.',
      leaveLater: 'Nos vamos mas tarde (por nuestra cuenta)',
      leaveLaterNote: 'Sin problema. El traslado del grupo al aeropuerto es solo el dia de salida, asi que tendreis que organizar vuestro traslado. Indica igualmente tu vuelo abajo.',
      yourArrivalDate: 'Tu fecha de llegada', yourDepartureDate: 'Tu fecha de salida',
      passportValidUntil: 'Espana exige que el pasaporte sea valido al menos 3 meses despues de tu salida, es decir, hasta al menos el',
      passportsTooSoon: 'Espana exige que cada pasaporte sea valido hasta al menos el',
      chatWithOperator: 'Chatea con tu operador turistico',
      announcementsReadOnly: 'Los anuncios son de solo lectura. Cambia a Chat Privado para enviar un mensaje.',
      announcement: 'Anuncio',
      flights: 'Vuelos', flightDetails: 'Datos de Vuelo', arrivalFlight: 'Vuelo de Ida',
      returnFlight: 'Vuelo de Regreso', flightNumber: 'Numero de Vuelo', airline: 'Aerolinea',
      departureAirport: 'Aeropuerto de Salida', arrivalAirport: 'Aeropuerto de Llegada',
      departureTime: 'Hora de Salida', arrivalTime: 'Hora de Llegada', terminal: 'Terminal',
      flightNotes: 'Notas', flightDate: 'Fecha', submitFlights: 'Guardar Datos de Vuelo',
      flightsSubmitted: 'Enviado', flightsSaved: 'Datos de vuelo guardados correctamente!',
      flightsNotSubmitted: 'Pendiente de envio',
      checklistTitle: 'Preparacion del Viaje', checklistDesc: 'Controla tu progreso antes de la salida',
      clTravelersRegistered: 'Viajeros registrados', clPassportDetails: 'Datos de pasaporte completos',
      clFlightDetails: 'Datos de vuelo enviados', clEmergencyContacts: 'Contactos de emergencia',
      clDietaryRequirements: 'Requisitos dieteticos indicados', clPaymentComplete: 'Pago completado',
      clFormsSigned: 'Formularios y consentimientos firmados', clItemsComplete: 'elementos completados',
      terms: 'Terminos y Condiciones', termsTitle: 'Terminos y Condiciones',
      termsIntro: 'Al reservar un tour con Odisea Tours, aceptas los siguientes terminos y condiciones. Por favor, leelos atentamente antes de confirmar tu reserva.',
      termsBooking: 'Reserva y Confirmacion',
      termsBookingP1: 'Una reserva se confirma una vez que Odisea Tours recibe el deposito requerido. Se enviara un correo de confirmacion con los detalles del tour y el codigo de acceso al recibir el pago.',
      termsBookingP2: 'Todos los viajeros deben registrarse a traves del portal del cliente con datos de pasaporte e informacion personal correctos. Odisea Tours no se responsabiliza de problemas derivados de informacion incorrecta proporcionada por el cliente.',
      termsPayment: 'Condiciones de Pago',
      termsPaymentP1: 'Se requiere un deposito no reembolsable al momento de la reserva para asegurar tu plaza. El monto del deposito se especificara en tu factura.',
      termsPaymentP2: 'El saldo restante debe pagarse en su totalidad antes de la fecha de vencimiento indicada en tu factura. El incumplimiento del pago puede resultar en la cancelacion de tu reserva.',
      termsPaymentP3: 'Los pagos pueden realizarse mediante transferencia bancaria o los metodos de pago disponibles en tu portal del cliente.',
      termsCancellation: 'Politica de Cancelacion',
      termsCancellationP1: 'El deposito pagado al momento de la reserva no es reembolsable.',
      termsCancellationP2: 'Las cancelaciones estan sujetas al siguiente calendario de reembolsos segun los dias restantes antes de la fecha de salida. Los reembolsos aplican unicamente a los pagos realizados mas alla del deposito no reembolsable:',
      termsCancellationTier1: '90 o mas dias antes de la salida — 75% de reembolso',
      termsCancellationTier2: '60 a 89 dias antes de la salida — 50% de reembolso',
      termsCancellationTier3: '30 a 59 dias antes de la salida — 25% de reembolso',
      termsCancellationTier4: 'Menos de 30 dias antes de la salida — sin reembolso',
      termsCancellationP3: 'Todas las solicitudes de cancelacion deben enviarse por escrito via correo electronico. La fecha de cancelacion es la fecha en que Odisea Tours recibe la solicitud escrita.',
      termsCancellationP4: 'En el improbable caso de que Odisea Tours no pueda operar un tour debido a circunstancias imprevistas, trabajaremos directamente con cada grupo para encontrar la mejor soluci\u00f3n posible, que puede incluir reprogramaci\u00f3n a fechas alternativas, aplicaci\u00f3n de cr\u00e9dito para un futuro tour, o un reembolso parcial o total a discreci\u00f3n de Odisea Tours.',
      termsChanges: 'Cambios y Modificaciones',
      termsChangesP1: 'Odisea Tours se reserva el derecho de realizar cambios en el itinerario, alojamiento o servicios si es necesario debido a circunstancias fuera de nuestro control (clima, disponibilidad, seguridad, etc.).',
      termsChangesActivities: 'Las actividades, entrenamientos, partidos, visitas a estadios, excursiones y entradas est\u00e1n sujetos a disponibilidad. Si alguna no est\u00e1 disponible en el momento de la reserva, o el proveedor la cancela o la cambia de fecha (clubes, LaLiga, instalaciones o autoridades locales), Odisea Tours la sustituir\u00e1 por otra de igual o mayor calidad. Estas sustituciones forman parte del servicio y no dan derecho a reembolso ni compensaci\u00f3n.',
      termsChangesP2: 'Si cualquier otro cambio significativo afecta al tour, los clientes seran notificados lo antes posible y se les ofrecera una alternativa o reembolso segun corresponda.',
      termsChangesP3: 'Los cambios solicitados por el cliente (fechas, nombres, servicios) estan sujetos a disponibilidad y pueden generar cargos adicionales.',
      termsTravel: 'Requisitos de Viaje',
      termsTravelP1: 'Es responsabilidad de cada viajero asegurarse de tener documentos de viaje validos (pasaporte, visa, etc.) durante todo el viaje. Odisea Tours no es responsable por denegacion de embarque o entrada por documentacion insuficiente.',
      termsTravelP2: 'Odisea Tours recomienda encarecidamente que todos los viajeros obtengan un seguro de viaje completo que cubra cancelacion, emergencias medicas, perdida de equipaje y repatriacion.',
      termsLiability: 'Responsabilidad',
      termsLiabilityP1: 'Odisea Tours actua como organizador e intermediario entre clientes y proveedores de servicios (hoteles, empresas de transporte, proveedores de actividades). No somos responsables de lesiones, perdidas, danos o retrasos causados por estos terceros.',
      termsLiabilityP2: 'Odisea Tours no es responsable de eventos fuera de nuestro control, incluyendo desastres naturales, pandemias, huelgas, disturbios politicos o restricciones de viaje impuestas por gobiernos.',
      termsConduct: 'Codigo de Conducta',
      termsConductP1: 'Se espera que todos los viajeros se comporten de manera responsable y respetuosa durante todo el tour. Odisea Tours se reserva el derecho de retirar a cualquier participante cuyo comportamiento interrumpa al grupo o ponga en peligro a otros, sin reembolso.',
      termsContact: 'Contacto',
      termsContactP1: 'Para cualquier pregunta sobre estos terminos, contacta a tu operador turistico a traves de la seccion de mensajes de tu portal del cliente o mediante los datos de contacto proporcionados en tu confirmacion de reserva.',
      termsLastUpdated: 'Ultima actualizacion'
    }
  },

  _t(key) {
    const lang = this._lang || 'en';
    return (this._translations[lang] && this._translations[lang][key]) || (this._translations.en[key]) || key;
  },

  toggleLanguage() {
    this._lang = this._lang === 'en' ? 'es' : 'en';
    sessionStorage.setItem('portal_lang', this._lang);
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.textContent = this._lang.toUpperCase();
    // Update nav drawer links
    this._updateNavLabels();
    // Re-render current section
    this.showSection(this.currentSection);
  },

  _updateNavLabels() {
    const navMap = {
      overview: 'overview', itinerary: 'itinerary', documents: 'documents',
      passengers: 'passengers', flights: 'flights', roomplan: 'roomPlan', messages: 'messages',
      forms: 'formsConsent', feedback: 'feedback', payments: 'payments', terms: 'terms'
    };
    document.querySelectorAll('.nav-drawer-links li').forEach(li => {
      const section = li.dataset.section;
      const key = navMap[section];
      if (key) {
        // Keep the SVG, just update the text node
        const textNodes = [...li.childNodes].filter(n => n.nodeType === 3);
        textNodes.forEach(n => n.textContent = '');
        // Append translated text
        const existing = li.querySelector('.nav-text');
        if (existing) existing.textContent = this._t(key);
        else {
          // Find text after SVG
          const lastText = [...li.childNodes].pop();
          if (lastText && lastText.nodeType === 3) lastText.textContent = '\n        ' + this._t(key) + '\n      ';
        }
      }
    });
    // Bottom tab bar labels
    const tabLabelMap = { overview: 'overview', passengers: 'passengers', flights: 'flights', messages: 'messages', payments: 'payments' };
    document.querySelectorAll('.bottom-tab').forEach(tab => {
      const key = tabLabelMap[tab.dataset.section];
      if (key) { const sp = tab.querySelector('span'); if (sp) sp.textContent = this._t(key); }
    });
    // Update header section title if not on overview
    if (this.currentSection !== 'overview') {
      const titleEl = document.getElementById('header-section-title');
      const sectionKeys = { itinerary: 'itinerary', documents: 'documents', passengers: 'passengers', flights: 'flights', roomplan: 'roomPlan', messages: 'messages', forms: 'formsConsent', feedback: 'feedback', payments: 'payments' };
      if (titleEl && sectionKeys[this.currentSection]) titleEl.textContent = this._t(sectionKeys[this.currentSection]);
    }
    // Sign out button
    const signOutBtn = document.querySelector('.nav-drawer-footer button');
    if (signOutBtn) signOutBtn.textContent = this._t('signOut');
    // Login screen
    const loginSubtitle = document.querySelector('.login-card .subtitle');
    if (loginSubtitle) loginSubtitle.textContent = this._t('enterCode');
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) loginBtn.textContent = this._t('continue');
    const codeInput = document.getElementById('portal-code-input');
    if (codeInput) codeInput.placeholder = this._t('accessCode');
  },

  async init() {
    // Initialize Firebase
    try {
      if (typeof firebase !== 'undefined' && FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey !== 'YOUR_API_KEY') {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        DB.firestore = firebase.firestore();
        DB.storage = firebase.storage();
        DB._firebaseReady = true;
        DB.firestore.enablePersistence({ synchronizeTabs: true }).catch(() => {});
      }
    } catch (e) {
      console.warn('Portal Firebase init failed:', e.message);
    }

    // Apply saved language
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.textContent = this._lang.toUpperCase();
    this._updateNavLabels();

    // Check URL param
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    // Admin mode — set via ?admin=1, persisted in sessionStorage
    if (params.get('admin') === '1') sessionStorage.setItem('portal_admin', '1');
    this._isAdmin = sessionStorage.getItem('portal_admin') === '1';

    // Check sessionStorage for existing session
    const savedCode = sessionStorage.getItem('portal_code');
    const savedTourId = sessionStorage.getItem('portal_tourId');

    if (code && code.toUpperCase() !== (savedCode || '').toUpperCase()) {
      // URL code differs from saved session — force fresh login
      sessionStorage.removeItem('portal_code');
      sessionStorage.removeItem('portal_tourId');
      sessionStorage.removeItem('portal_mode');
      sessionStorage.removeItem('portal_familyId');
      document.getElementById('portal-code-input').value = code;
      await this.handleLogin();
    } else if (savedCode && savedTourId) {
      // Restore from session
      this._portalMode = sessionStorage.getItem('portal_mode') || 'tour';
      this._familyId = sessionStorage.getItem('portal_familyId') || null;
      await this.loadTour(savedCode, savedTourId);
    } else if (code) {
      document.getElementById('portal-code-input').value = code;
      await this.handleLogin();
    }
  },

  async handleLogin(event) {
    if (event) event.preventDefault();
    const code = document.getElementById('portal-code-input').value.trim().toUpperCase();
    const errorEl = document.getElementById('portal-login-error');
    errorEl.style.display = 'none';

    if (!code) {
      errorEl.textContent = Portal._t('enterAccessCode');
      errorEl.style.display = 'block';
      return;
    }

    if (!DB._firebaseReady) {
      errorEl.textContent = Portal._t('firebaseError');
      errorEl.style.display = 'block';
      return;
    }

    // Query Firestore for tour by access code
    const tour = await DB.getTourByAccessCode(code);
    if (!tour) {
      errorEl.textContent = Portal._t('invalidCode');
      errorEl.style.display = 'block';
      return;
    }

    // Store portal mode info
    this._portalMode = tour._portalMode || 'tour';
    this._familyId = tour._familyId || null;
    sessionStorage.setItem('portal_mode', this._portalMode);
    if (this._familyId) sessionStorage.setItem('portal_familyId', this._familyId);

    await this.loadTour(code, tour.id);
  },

  async loadTour(code, tourId) {
    this.tourId = String(tourId);
    sessionStorage.setItem('portal_code', code);
    sessionStorage.setItem('portal_tourId', this.tourId);
    // Tell the rules which code this browser holds, so a family only ever
    // reads and writes its own travellers, flights, forms and messages.
    this._session = await DB.ensurePortalSession(code);

    // Fetch the public projection, never the tour document itself. The tour doc
    // carries costs, margins and provider amounts and is admin-only.
    try {
      const doc = await DB.firestore.collection('tours').doc(this.tourId)
        .collection('portal').doc('public').get();
      if (doc.exists) {
        this.tourData = { id: this.tourId, ...doc.data() };
      } else {
        // Transitional: a tour that has not been re-projected yet. Works only
        // until the hardened rules land, which is the point - it keeps portals
        // alive between deploying this code and running the migration.
        console.warn('No portal projection for tour ' + this.tourId +
                     ' - run DB.migratePortalProjections() from the CRM.');
        const legacy = await DB.firestore.collection('tours').doc(this.tourId).get();
        if (!legacy.exists) { this.logout(); return; }
        this.tourData = { id: legacy.id, ...legacy.data() };
      }
    } catch (e) {
      console.warn('Load tour failed:', e.message);
      this.logout();
      return;
    }

    // Resolve family data if in family mode
    if (this._portalMode === 'family' && this._familyId) {
      const ics = this.tourData.individualClients || [];
      this._familyData = ics.find(ic => String(ic.id) === String(this._familyId)) || null;
      this._familyPayment = await DB.getFamilyPayment(code);
      this._familyCode = code;
      this._familyChoices = {};
      if (this._familyPayment && FamilyPlan.isDynamic(this._familyPayment)) {
        try {
          const cd = await DB.firestore.collection('tours').doc(String(this.tourId)).collection('familyChoices').doc(String(this._familyId)).get();
          this._familyChoices = (cd.exists && cd.data()) || {};
        } catch (e) { console.warn('Family choices read failed:', e.message); }
      }
      DB.touchAccessCode(code);
    }

    // Switch from login to main portal
    document.getElementById('portal-login').style.display = 'none';
    document.getElementById('portal-main').style.display = 'block';

    // Update drawer header
    if (this._portalMode === 'family' && this._familyData) {
      document.getElementById('drawer-tour-name').textContent = this._familyData.name || 'Your Portal';
      document.getElementById('drawer-tour-dest').textContent = (this.tourData.tourName || '') + ' — ' + (this.tourData.destination || '');
    } else {
      document.getElementById('drawer-tour-name').textContent = this.tourData.tourName || 'Tour';
      document.getElementById('drawer-tour-dest').textContent = this.tourData.destination || '';
    }

    // Update nav visibility for family mode
    this._updateNavForMode();

    this.showSection('overview');
  },

  logout() {
    sessionStorage.removeItem('portal_code');
    sessionStorage.removeItem('portal_tourId');
    sessionStorage.removeItem('portal_mode');
    sessionStorage.removeItem('portal_familyId');
    if (this._messageListener) this._messageListener();
    this.tourId = null;
    this.tourData = null;
    this._portalMode = 'tour';
    this._familyId = null;
    this._familyData = null;
    this._familyPayment = null;
    this._messageTab = 'private';
    this._allMessages = [];
    this._flightData = null;
    document.getElementById('portal-login').style.display = 'flex';
    document.getElementById('portal-main').style.display = 'none';
  },

  toggleDrawer() {
    document.getElementById('nav-drawer').classList.toggle('open');
    document.getElementById('nav-drawer-overlay').classList.toggle('open');
  },

  _updateNavForMode() {
    const isFamily = this._portalMode === 'family';
    // In family mode, hide Room Plan (group-level feature), show Flights
    document.querySelectorAll('.nav-drawer-links li').forEach(li => {
      if (li.dataset.section === 'roomplan') {
        li.style.display = isFamily ? 'none' : '';
      }
      if (li.dataset.section === 'flights') {
        li.style.display = isFamily ? '' : 'none';
      }
      // Families settle up with the group organiser, not with Odisea, so a
      // balance from our invoices would be somebody else's number.
      if (li.dataset.section === 'payments') {
        li.style.display = this._paymentsVisible() ? '' : 'none';
      }
    });
    document.querySelectorAll('.bottom-tab').forEach(tab => {
      if (tab.dataset.section === 'payments') {
        tab.style.display = this._paymentsVisible() ? '' : 'none';
      }
    });
  },

  // Families never see Odisea's invoicing: the group organiser collects from
  // them directly. Guarded here rather than only in the nav so a stale
  // sessionStorage section or a direct showSection call cannot reach it.
  // The exception is a family that pays Odisea directly and has its own payment
  // plan on its access code (see DB.getFamilyPayment).
  _paymentsVisible() {
    return this._portalMode !== 'family' || !!this._familyPayment;
  },

  showSection(name) {
    if (name === 'payments' && !this._paymentsVisible()) name = 'overview';
    // The full room plan is for Odisea and the organiser, not for families.
    if (name === 'roomplan' && this._portalMode === 'family') name = 'overview';
    this.currentSection = name;
    // Toggle active nav items
    document.querySelectorAll('.nav-drawer-links li').forEach(li => {
      li.classList.toggle('active', li.dataset.section === name);
    });
    // Toggle sections
    document.querySelectorAll('.portal-section').forEach(s => {
      s.classList.toggle('active', s.id === 'section-' + name);
    });
    // Close drawer
    document.getElementById('nav-drawer').classList.remove('open');
    document.getElementById('nav-drawer-overlay').classList.remove('open');

    // Update header: back button + section title
    const isOverview = name === 'overview';
    const backBtn = document.getElementById('header-back-btn');
    const titleEl = document.getElementById('header-section-title');
    const logoEl = document.getElementById('header-logo');
    if (backBtn) backBtn.classList.toggle('visible', !isOverview);
    if (logoEl) logoEl.style.display = isOverview ? '' : 'none';
    if (titleEl) {
      titleEl.classList.toggle('visible', !isOverview);
      const sectionNames = {
        itinerary: 'Itinerary', documents: 'Documents', passengers: 'Passengers',
        flights: 'Flights', roomplan: 'Room Plan', messages: 'Messages',
        forms: 'Forms & Consent', feedback: 'Feedback', payments: 'Payments',
        terms: 'Terms & Conditions'
      };
      titleEl.textContent = sectionNames[name] || '';
    }

    // Update bottom tab bar
    document.querySelectorAll('.bottom-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.section === name);
    });

    // Scroll to top
    window.scrollTo(0, 0);

    // Render the section
    switch (name) {
      case 'overview': this.renderOverview(); break;
      case 'itinerary': this.renderItinerary(); break;
      case 'documents': this.renderDocuments(); break;
      case 'passengers': this.renderPassengers(); break;
      case 'flights': this.renderFlights(); break;
      case 'roomplan': this.renderRoomPlan(); break;
      case 'messages': this.renderMessages(); break;
      case 'forms': this.renderForms(); break;
      case 'feedback': this.renderFeedback(); break;
      case 'payments': this.renderPaymentStatus(); break;
      case 'terms': this.renderTerms(); break;
    }
  },

  renderOverview() {
    const t = this.tourData;
    if (!t) return;
    const container = document.getElementById('section-overview');
    const isFamily = this._portalMode === 'family' && this._familyData;

    // Calculate countdown
    const start = Portal._day(t.startDate);
    const now = new Date();
    const diff = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
    let countdownText = '';
    if (diff > 0) countdownText = diff + ' ' + Portal._t('daysToGo');
    else if (diff === 0) countdownText = Portal._t('departingToday');
    else countdownText = Portal._t('tourInProgress');

    const groupSize = (t.numStudents || 0) + (t.numSiblings || 0) + (t.numAdults || 0) + (t.numFOC || 0);
    const familyTravelers = isFamily ? Portal._familyExpected() : 0;

    container.innerHTML = `
      <div class="hero-card">
        ${isFamily ? `<h1>${this._familyData.name || 'Your Portal'}</h1>
        <div class="hero-dest">${t.tourName || ''} — ${t.destination || ''}</div>` : `<h1>${t.tourName || 'Your Tour'}</h1>
        <div class="hero-dest">${t.destination || ''}</div>`}
        <div class="countdown-badge">${countdownText}</div>
      </div>

      <div class="info-grid">
        <div class="info-card">
          <div class="ic-label">${Portal._t('dates')}</div>
          <div class="ic-value">${Portal._fmtDate(t.startDate)} — ${Portal._fmtDate(t.endDate)}</div>
        </div>
        <div class="info-card">
          <div class="ic-label">${Portal._t('duration')}</div>
          <div class="ic-value">${t.nights || 0} ${Portal._t('nights')}</div>
        </div>
        ${isFamily ? `
        <div class="info-card">
          <div class="ic-label">${Portal._t('familyTravelers')}</div>
          <div class="ic-value">${familyTravelers} ${Portal._t('travelers')}</div>
        </div>
        <div class="info-card">
          <div class="ic-label">${Portal._t('group')}</div>
          <div class="ic-value">${t.groupName || t.tourName || '—'}</div>
        </div>` : `
        <div class="info-card">
          <div class="ic-label">${Portal._t('group')}</div>
          <div class="ic-value">${t.groupName || '—'}</div>
        </div>
        <div class="info-card">
          <div class="ic-label">${Portal._t('groupSize')}</div>
          <div class="ic-value">${groupSize} ${Portal._t('travelers')}</div>
        </div>`}
      </div>

      <div class="action-grid">
        <button class="action-btn" onclick="Portal.showSection('itinerary')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>${Portal._t('itinerary')}</span>
        </button>
        <button class="action-btn" onclick="Portal.showSection('documents')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          <span>${Portal._t('documents')}</span>
        </button>
        <button class="action-btn" onclick="Portal.showSection('passengers')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="9" cy="7" r="4"/></svg>
          <span>${Portal._t('passengers')}</span>
        </button>
        <button class="action-btn" onclick="Portal.showSection('flights')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5 5.1 3 -1.9 1.9-2.1-.5-.6.6 2.6 1.5 1.5 2.6.6-.6-.5-2.1 1.9-1.9 3 5.1.5-.3c.4-.2.6-.6.5-1.1z"/></svg>
          <span>${Portal._t('flights')}</span>
        </button>
        ${isFamily ? `<button class="action-btn" onclick="Portal.showSection('forms')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>
          <span>${Portal._t('formsConsent')}</span>
        </button>` : `<button class="action-btn" onclick="Portal.showSection('roomplan')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/></svg>
          <span>${Portal._t('roomPlan')}</span>
        </button>`}
        <button class="action-btn" onclick="Portal.showSection('messages')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
          <span>${Portal._t('messages')}</span>
        </button>
      </div>

      <div id="overview-payment-summary"></div>

      ${this._portalMode === 'family' && t.paymentsHandledBy ? `
      <div style="background:white;border-radius:var(--radius-lg);padding:1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem;border-left:4px solid var(--navy)">
        <div style="font-size:0.9rem;font-weight:600;color:var(--navy)">Payments</div>
        <div style="font-size:0.84rem;color:var(--gray-500);margin-top:0.2rem">Payments for this trip are handled by <strong>${String(t.paymentsHandledBy).replace(/[&<>"]/g, '')}</strong>. Please contact them for any question about payments.</div>
      </div>` : ''}

      <div id="overview-checklist"></div>

      <div id="overview-family-status"></div>

      <div onclick="Portal.showSection('terms')" style="background:white;border-radius:var(--radius-lg);padding:1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem;cursor:pointer;display:flex;align-items:center;gap:0.8rem">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        <div style="flex:1">
          <div style="font-size:0.9rem;font-weight:600;color:var(--navy)">${Portal._t('terms')}</div>
          <div style="font-size:0.78rem;color:var(--gray-400)">${Portal._t('termsCancellation')} &middot; ${Portal._t('termsPayment')}</div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gray-300)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <div class="contact-card">
        <h4>${Portal._t('tourOperator')}</h4>
        <p><strong>Odisea Tours</strong></p>
        <p>${Portal._t('contactUs')} <a href="mailto:juan@odisea-tours.com" style="color:var(--navy);font-weight:600">juan@odisea-tours.com</a>.</p>
        <button class="btn-primary btn-sm" style="margin-top:0.6rem" onclick="Portal._messageTab='private';Portal.showSection('messages')">${Portal._t('sendUsMessage')}</button>
      </div>`;

    // Load payment summary and checklist async
    this._renderOverviewPayments();
    this._renderOverviewChecklist();
    this._renderFamilyStatus();
  },

  // Organiser view: one row per family with what is still missing. Ticks and
  // counts only - no other family's personal data reaches this screen.
  async _renderFamilyStatus() {
    const el = document.getElementById('overview-family-status');
    const t = this.tourData;
    if (!el || !t || this._portalMode === 'family' || !DB._firebaseReady) return;
    const families = t.individualClients || [];
    if (!families.length) { el.innerHTML = ''; return; }
    el.innerHTML = '<div style="text-align:center;padding:1rem"><div class="spinner"></div></div>';
    let passengers = [], flights = [], sigs = {}, paidById = {}, goingById = {};
    const tourCol = name => DB.firestore.collection('tours').doc(String(this.tourId)).collection(name).get()
      .then(snap => { const o = {}; snap.forEach(d => { o[d.id] = d.data() || {}; }); return o; }).catch(() => ({}));
    try {
      [passengers, flights, sigs, paidById, goingById] = await Promise.all([
        DB.getTourPassengers(this.tourId).catch(() => []),
        DB.getAllFamilyFlights(this.tourId).catch(() => []),
        DB.getTourSignatures(this.tourId).catch(() => ({})),
        DB.firestore.collection('tours').doc(String(this.tourId)).collection('familyPaid').get()
          .then(snap => { const o = {}; snap.forEach(d => { o[d.id] = d.data() || {}; }); return o; }).catch(() => ({})),
        tourCol('familyChoices')
      ]);
    } catch (e) {}
    const goingCell = id => {
      const g = goingById[String(id)];
      if (!g || g.confirmedCount == null) return '<span style="color:var(--gray-300)">&middot;</span>';
      return '<strong style="color:var(--navy)">' + g.confirmedCount + '</strong>' + (g.tbcCount ? ' <span style="color:var(--amber, #d97706)">+' + g.tbcCount + ' TBC</span>' : '');
    };
    const paidCell = id => {
      const p = paidById[String(id)];
      if (!p || !p.count) return '<span style="color:var(--gray-300)">&middot;</span>';
      if (p.paid >= p.count) return '<span style="color:var(--green);font-weight:700">&#10003;</span> <span style="color:var(--gray-400)">all</span>';
      if (p.paid > 0) return '<span style="color:var(--green);font-weight:700">&#10003;</span> <span style="color:var(--gray-400)">' + p.paid + '/' + p.count + '</span>';
      return '<span style="color:var(--red);font-weight:700">&times;</span> <span style="color:var(--gray-400)">0/' + p.count + '</span>';
    };
    const expectedById = {};
    Object.entries(goingById).forEach(([id, g]) => { if (g && g.confirmedCount != null) expectedById[id] = g.confirmedCount; });
    const rows = DB.familyStatusRows(t, families, passengers, flights, sigs, {}, expectedById);
    const done = rows.filter(r => r.complete).length;
    const mark = ok => ok ? '<span style="color:var(--green);font-weight:700">&#10003;</span>' : '<span style="color:var(--red);font-weight:700">&times;</span>';
    const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    el.innerHTML = `
      <div style="background:white;border-radius:var(--radius-lg);padding:1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;margin-bottom:0.6rem">
          <div style="font-size:0.95rem;font-weight:700;color:var(--navy)">Family status</div>
          <div style="font-size:0.8rem;color:var(--gray-400)">${done}/${rows.length} families complete${t.portalDataDeadline ? ' &middot; deadline ' + Portal._fmtDate(t.portalDataDeadline) : ''}</div>
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem">
            <thead><tr style="text-align:left;color:var(--gray-400)">
              <th style="padding:0.3rem 0.4rem">Family</th><th style="padding:0.3rem 0.4rem">Team</th>
              <th style="padding:0.3rem 0.4rem;text-align:center">Travelers</th><th style="padding:0.3rem 0.4rem;text-align:center">Passports</th>
              <th style="padding:0.3rem 0.4rem;text-align:center">Flights</th><th style="padding:0.3rem 0.4rem;text-align:center">Forms</th>
              <th style="padding:0.3rem 0.4rem;text-align:center" title="Travelers confirmed by the family, and possible extra travelers (TBC)">Going</th>
              <th style="padding:0.3rem 0.4rem;text-align:center" title="Payments made (deposit, second, final)">Paid</th>
            </tr></thead>
            <tbody>${rows.map(r => `<tr style="border-top:1px solid var(--gray-100)">
              <td style="padding:0.35rem 0.4rem;font-weight:600;color:var(--navy)">${esc(r.name)}</td>
              <td style="padding:0.35rem 0.4rem;color:var(--gray-500)">${esc(r.team)}</td>
              <td style="padding:0.35rem 0.4rem;text-align:center">${mark(r.travelersOk)} <span style="color:var(--gray-400)">${r.travelers}/${r.expected || '?'}</span></td>
              <td style="padding:0.35rem 0.4rem;text-align:center">${mark(r.passportsOk)}</td>
              <td style="padding:0.35rem 0.4rem;text-align:center">${mark(r.flightsOk)}</td>
              <td style="padding:0.35rem 0.4rem;text-align:center">${mark(r.formsOk)} <span style="color:var(--gray-400)">${r.formsSigned}/${r.formsRequired}</span></td>
              <td style="padding:0.35rem 0.4rem;text-align:center;white-space:nowrap">${goingCell(r.id)}</td>
              <td style="padding:0.35rem 0.4rem;text-align:center;white-space:nowrap">${paidCell(r.id)}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`;
  },

  async _renderOverviewPayments() {
    const el = document.getElementById('overview-payment-summary');
    if (!el) return;
    if (!this._paymentsVisible()) { el.innerHTML = ''; return; }
    if (this._portalMode === 'family' && this._familyPayment) {
      el.innerHTML = this._familyPaymentSummaryHtml();
      return;
    }
    const t = this.tourData;
    const isFamily = this._portalMode === 'family' && this._familyId;

    let invoices = [];
    try {
      if (isFamily) {
        invoices = await DB.getTourInvoicesForFamily(this.tourId, this._familyId);
      } else {
        invoices = await DB.getTourInvoices(this.tourId);
      }
    } catch (e) {}

    if (!invoices.length && !t.portalPaymentCard && !t.portalPaymentWise) return;

    const totalDue = invoices.reduce((s, i) => s + (Number(i.amount) || 0), 0);
    const totalPaid = invoices.reduce((s, i) => s + (i.payments || []).reduce((ps, p) => ps + Number(p.amount), 0), 0);
    const balance = totalDue - totalPaid;
    const cur = (invoices[0] && invoices[0].currency) || (t && t.currency) || 'EUR';
    const pctPaid = totalDue > 0 ? Math.min(100, Math.round(totalPaid / totalDue * 100)) : 0;

    el.innerHTML = `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-top:1rem;box-shadow:var(--shadow);cursor:pointer" onclick="Portal.showSection('payments')">
        <h4 style="font-family:var(--font-display);color:var(--navy);margin-bottom:0.8rem;font-size:1.05rem">${Portal._t('payment')}</h4>
        ${invoices.length ? `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.8rem;margin-bottom:0.8rem;text-align:center">
            <div><div style="font-size:0.72rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Total Due</div><div style="font-size:1.1rem;font-weight:700;color:var(--navy)">${Portal._fmtCurrency(totalDue, cur)}</div></div>
            <div><div style="font-size:0.72rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Paid</div><div style="font-size:1.1rem;font-weight:700;color:var(--green)">${Portal._fmtCurrency(totalPaid, cur)}</div></div>
            <div><div style="font-size:0.72rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Balance</div><div style="font-size:1.1rem;font-weight:700;color:${balance > 0 ? 'var(--red)' : 'var(--green)'}">${Portal._fmtCurrency(balance, cur)}</div></div>
          </div>
          <div style="background:var(--gray-100);border-radius:10px;height:8px;overflow:hidden;margin-bottom:0.5rem">
            <div style="background:${pctPaid >= 100 ? 'var(--green)' : 'var(--amber)'};height:100%;width:${pctPaid}%;border-radius:10px;transition:width 0.5s"></div>
          </div>
          <p style="text-align:center;font-size:0.78rem;color:var(--gray-400)">${pctPaid}% paid &mdash; tap for details</p>
        ` : `<p style="font-size:0.88rem;color:var(--gray-400);margin-bottom:0.8rem">${Portal._t('paymentLinks')}</p>`}
        ${(t.portalPaymentCard || t.portalPaymentWise) ? `
          <div style="display:flex;gap:0.8rem;flex-wrap:wrap;margin-top:0.8rem">
            ${t.portalPaymentCard ? `<a href="${Portal._escapeAttr(t.portalPaymentCard)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="flex:1;min-width:140px;display:flex;align-items:center;justify-content:center;gap:0.5rem;padding:0.6rem 1rem;background:var(--navy);color:white;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.85rem">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              ${Portal._t('payByCard')}
            </a>` : ''}
            ${t.portalPaymentWise ? `<a href="${Portal._escapeAttr(t.portalPaymentWise)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="flex:1;min-width:140px;display:flex;align-items:center;justify-content:center;gap:0.5rem;padding:0.6rem 1rem;background:#9FE870;color:#163300;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.85rem">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
              ${Portal._t('payViaWise')}
            </a>` : ''}
          </div>` : ''}
      </div>`;
  },

  renderItinerary() {
    const t = this.tourData;
    if (!t) return;
    const container = document.getElementById('section-itinerary');
    const days = t.itinerary || [];

    if (!days.length) {
      container.innerHTML = `
        <div class="section-header">
          <h2>Itinerary</h2>
          <p>Your day-by-day schedule</p>
        </div>
        <div class="empty-state">
          <p>The itinerary is being prepared. Check back soon!</p>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="section-header">
        <h2>${Portal._t('itinerary')}</h2>
        <p>${days.length} ${Portal._t('daysNights')}${t.nights ? ' &middot; ' + t.nights + ' ' + Portal._t('nights') : ''}${t.startDate ? ' &middot; ' + Portal._fmtDate(t.startDate) + ' – ' + Portal._fmtDate(t.endDate) : ''}</p>
      </div>
      <div style="background:#fff8e6;border:1px solid #f5d98b;border-radius:var(--radius-lg);padding:0.8rem 1rem;margin-bottom:1rem;font-size:0.85rem;line-height:1.5">
        <strong style="color:var(--navy)">${Portal._t('itinDraftTitle')}.</strong> ${Portal._t('itinDraftNote')}
      </div>
      ${days.map(day => `
        <div class="itin-day">
          <div class="itin-day-header">
            <div class="itin-day-num">${day.day}</div>
            <div class="itin-day-title">${day.title || 'Day ' + day.day}</div>
            <div class="itin-day-date">${Portal._fmtDate(day.date)}</div>
          </div>
          <div class="itin-day-items">
            ${(day.items || []).filter(item => item.description || item.time).map(item => `
              <div class="itin-item">
                <div class="itin-time">${item.time || ''}</div>
                <div class="itin-desc ${item.highlight ? 'highlight' : ''}">${item.description || ''}</div>
              </div>
            `).join('') || '<div class="itin-item"><div class="itin-desc" style="color:var(--gray-300)">Details coming soon</div></div>'}
          </div>
        </div>
      `).join('')}

      ${(t.inclusions && t.inclusions.length) ? `
        <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-top:1rem;box-shadow:var(--shadow)">
          <h3 style="font-family:var(--font-display);color:var(--navy);margin-bottom:0.8rem;font-size:1.05rem">What's Included</h3>
          ${t.inclusions.map(item => `
            <div style="display:flex;align-items:center;gap:0.5rem;padding:0.3rem 0;font-size:0.88rem;color:var(--gray-600)">
              <span style="color:var(--green);font-weight:700">&#10003;</span> ${item}
            </div>
          `).join('')}
        </div>` : ''}`;
  },

  async renderDocuments() {
    const container = document.getElementById('section-documents');
    container.innerHTML = `
      <div class="section-header">
        <h2>Documents</h2>
        <p>Download tour documents and files</p>
      </div>
      <div style="text-align:center;padding:2rem"><div class="spinner"></div></div>`;

    const isFamily = this._portalMode === 'family' && this._familyId;
    const [docs, invoices] = await Promise.all([
      DB.getTourDocuments(this.tourId),
      isFamily
        ? DB.getTourInvoicesForFamily(this.tourId, this._familyId)
        : DB.getTourInvoices(this.tourId)
    ]);
    // Keep them on the instance so downloadInvoice() can find them later.
    this._paymentInvoices = invoices;

    const total = docs.length + invoices.length;
    if (!total) {
      container.innerHTML = `
        <div class="section-header">
          <h2>Documents</h2>
          <p>Download tour documents and files</p>
        </div>
        <div class="empty-state">
          <p>No documents uploaded yet. Check back later!</p>
        </div>`;
      return;
    }

    const invoiceCards = invoices.map(inv => {
      const paid = (inv.payments || []).reduce((s, p) => s + Number(p.amount), 0);
      const balance = Number(inv.amount) - paid;
      const status = balance <= 0 ? 'PAID' : paid > 0 ? 'PARTIAL' : 'UNPAID';
      const statusColor = balance <= 0 ? 'var(--green)' : paid > 0 ? 'var(--amber)' : 'var(--red)';
      const cur = inv.currency || (this.tourData && this.tourData.currency) || 'EUR';
      return `
        <div class="doc-item">
          <div class="doc-icon">\uD83E\uDDFE</div>
          <div class="doc-info">
            <div class="doc-name">Invoice ${inv.number || ''} \u00B7 ${Portal._fmtCurrency(Number(inv.amount), cur)}</div>
            <div class="doc-meta">
              <span style="color:${statusColor};font-weight:600">${status}</span>
              ${balance > 0 ? ' \u2022 ' + Portal._fmtCurrency(balance, cur) + ' due' : ''}
              ${inv.wiseReference ? ' \u2022 Ref: <code style="background:#fff8e1;padding:0.05rem 0.3rem;border-radius:3px;font-size:0.78rem">' + Portal._escapeAttr(inv.wiseReference) + '</code>' : ''}
            </div>
          </div>
          <button onclick="Portal.downloadInvoice(${inv.id})" class="doc-download" style="background:var(--navy);color:white;border:none;cursor:pointer;font:inherit">Download PDF</button>
        </div>`;
    }).join('');

    const fileCards = docs.map(doc => {
      const ext = (doc.name || '').split('.').pop().toLowerCase();
      const icon = { pdf: '\uD83D\uDCC4', doc: '\uD83D\uDCC3', docx: '\uD83D\uDCC3', xls: '\uD83D\uDCCA', xlsx: '\uD83D\uDCCA', jpg: '\uD83D\uDDBC', jpeg: '\uD83D\uDDBC', png: '\uD83D\uDDBC' }[ext] || '\uD83D\uDCC1';
      const size = doc.size ? (doc.size < 1024*1024 ? Math.round(doc.size/1024) + ' KB' : (doc.size/(1024*1024)).toFixed(1) + ' MB') : '';
      return `
        <div class="doc-item">
          <div class="doc-icon">${icon}</div>
          <div class="doc-info">
            <div class="doc-name">${doc.name}</div>
            <div class="doc-meta">${size}${doc.uploadedAt ? ' \u2022 ' + Portal._fmtDate(doc.uploadedAt) : ''}</div>
          </div>
          <a href="${doc.url}" target="_blank" class="doc-download" rel="noopener">Download</a>
        </div>`;
    }).join('');

    container.innerHTML = `
      <div class="section-header">
        <h2>Documents</h2>
        <p>${total} file${total!==1?'s':''} available</p>
      </div>
      ${invoices.length ? `
        <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--gray-400);font-weight:700;margin:0.4rem 0 0.5rem">Invoices</div>
        ${invoiceCards}
      ` : ''}
      ${docs.length ? `
        <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--gray-400);font-weight:700;margin:${invoices.length ? '1.2rem' : '0.4rem'} 0 0.5rem">Tour Files</div>
        ${fileCards}
      ` : ''}`;
  },

  _passengers: [],
  _invoices: [],

  async renderPassengers() {
    const container = document.getElementById('section-passengers');
    const isFamily = this._portalMode === 'family' && this._familyData;
    container.innerHTML = `
      <div class="section-header">
        <h2>${Portal._t('passengers')}</h2>
        <p>${isFamily ? Portal._t('registerFamilyTravelers') : Portal._t('registerTravelers')}</p>
      </div>
      <div style="text-align:center;padding:2rem"><div class="spinner"></div></div>`;

    // Load passengers and invoices in parallel
    const [allPassengers, invoices] = await Promise.all([
      isFamily ? DB.getFamilyPassengers(this.tourId, this._familyId).catch(() => [])
               : DB.getTourPassengers(this.tourId),
      (Portal._paymentsVisible() && !isFamily) ? DB.getTourInvoices(this.tourId) : Promise.resolve([])
    ]);
    this._passengers = allPassengers.filter(p => !p._removed);
    this._invoices = invoices;

    // Filter passengers for family mode
    let passengers = this._passengers;
    if (isFamily) {
      const familyName = (this._familyData.name || '').toLowerCase().trim();
      passengers = allPassengers.filter(p => {
        if (p.familyId && String(p.familyId) === String(this._familyId)) return true;
        if (p.family && familyName && p.family.toLowerCase().trim() === familyName) return true;
        return false;
      });
    }

    // Sort alphabetically by last name (then first name) so family members
    // group together in the list.
    passengers = passengers.slice().sort((a, b) => {
      const la = (a.lastName || '').toLowerCase();
      const lb = (b.lastName || '').toLowerCase();
      if (la !== lb) return la < lb ? -1 : 1;
      const fa = (a.firstName || '').toLowerCase();
      const fb = (b.firstName || '').toLowerCase();
      return fa < fb ? -1 : fa > fb ? 1 : 0;
    });

    // Odisea's own tour directors travel with the group but are not a client place:
    // they are never invoiced, so they stay out of the headline count and sit at the
    // bottom of the list under their own heading.
    const directors = passengers.filter(p => Portal._isTourDirector(p));
    const clientPax = passengers.filter(p => !Portal._isTourDirector(p));
    passengers = clientPax.concat(directors);

    const t = this.tourData;
    const totalExpected = isFamily
      ? Portal._familyExpected()
      : ((t.numStudents || 0) + (t.numSiblings || 0) + (t.numAdults || 0) + (t.numFOC || 0));

    // Progress is measured in completed passport records, not in rows. The
    // denominator is how many people we expect, so unregistered travellers
    // count against it too.
    const completeCount = clientPax.filter(p => Portal._paxComplete(p)).length;
    const denominator = Math.max(totalExpected || 0, clientPax.length);
    const pct = denominator ? Math.round(completeCount / denominator * 100) : 0;
    const outstanding = Math.max(0, denominator - completeCount);
    const expiringSoon = clientPax.filter(p => Portal._paxPassportTooSoon(p)).length;

    let html = `
      <div class="section-header">
        <h2>${Portal._t('passengers')}</h2>
        <p>${completeCount} of ${denominator} complete${directors.length ? ' &bull; plus ' + directors.length + ' Odisea tour director' + (directors.length > 1 ? 's' : '') + ' (not charged)' : ''}</p>
      </div>

      ${denominator ? `<div class="pax-progress-bar">
        <div class="pax-progress-fill" style="width:${Math.min(100, pct)}%;background:${pct === 100 ? 'var(--green, #22c55e)' : '#f0a500'}"></div>
        <span class="pax-progress-label">${pct}%</span>
      </div>` : ''}

      ${outstanding ? `<div style="background:#fdecea;border:1px solid #f5c2bd;border-radius:8px;padding:0.7rem 0.9rem;margin:0.6rem 0;font-size:0.85rem;line-height:1.45">
        <strong>${outstanding} traveller${outstanding > 1 ? 's' : ''} still need${outstanding > 1 ? '' : 's'} passport details.</strong>
        Tap a traveller below to fill in their passport exactly as printed. We cannot issue tickets or check anyone into a hotel without this.
      </div>` : `<div style="background:#e9f7ef;border:1px solid #bfe3cd;border-radius:8px;padding:0.7rem 0.9rem;margin:0.6rem 0;font-size:0.85rem">
        <strong>All done.</strong> Every traveller has full passport details on file. Thank you.
      </div>`}

      ${expiringSoon ? `<div style="background:#fff4e5;border:1px solid #ffd8a8;border-radius:8px;padding:0.7rem 0.9rem;margin:0.6rem 0;font-size:0.85rem;line-height:1.45">
        <strong>${expiringSoon} passport${expiringSoon > 1 ? 's expire' : ' expires'} too soon.</strong>
        ${Portal._t('passportsTooSoon')} ${Portal._fmtDate(Portal._passportMinDate())}. Please renew and update the details here.
      </div>` : ''}

      <button class="add-pax-btn" onclick="Portal.showPassengerForm()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom:2px"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
        ${Portal._t('addPassenger')}
      </button>
      <div id="pax-form-container"></div>
      ${passengers.length ? `<div style="margin:0.6rem 0 0.8rem;position:relative">
        <input id="pax-search" placeholder="Search by first, last or family name..." oninput="Portal._filterPaxList(this.value)"
          style="width:100%;padding:0.6rem 0.85rem 0.6rem 2.2rem;border:1.5px solid var(--gray-200);border-radius:var(--radius);font-size:0.9rem;outline:none;background:#fff">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" stroke-width="2" style="position:absolute;left:0.7rem;top:50%;transform:translateY(-50%);pointer-events:none"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </div>` : ''}`;

    this._selectedPax = new Set();

    // Confirmed / TBC per traveler (js/family-plan.js).
    const tbc = await this._paxTravelStatus(passengers);
    const travelTag = p => {
      const x = tbc.byPax.get(p.id);
      if (!x) return '';
      if (x.status === 'confirmed') return '<span class="pax-tag pax-tag-green">Confirmed</span>';
      return x.closed ? '<span class="pax-tag pax-tag-gray">Not travelling</span>' : '<span class="pax-tag pax-tag-amber">TBC</span>';
    };

    if (passengers.length) {
      html += `
        <div id="pax-select-toolbar" style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.8rem;flex-wrap:wrap">
          <label style="display:flex;align-items:center;gap:0.4rem;cursor:pointer;font-size:0.82rem;font-weight:600;color:var(--gray-500)">
            <input type="checkbox" id="pax-select-all" onchange="Portal.toggleSelectAll(this.checked)" style="width:16px;height:16px;accent-color:var(--navy)">
            Select All (${passengers.length})
          </label>
          <button id="pax-delete-selected-btn" class="btn-outline btn-sm" style="border-color:var(--red);color:var(--red);display:none;margin-left:auto" onclick="Portal.showDeleteSelectedWarning()">
            Delete Selected (<span id="pax-selected-count">0</span>)
          </button>
        </div>
        <div id="pax-delete-warning" style="display:none"></div>`;
      html += `<div class="pax-list">`;
      let directorHeadingDone = false;
      html += passengers.map(p => {
        // A stub carries the player's name, so its initials would claim to be a
        // person we have not been told about yet.
        const initials = p._placeholder
          ? '?'
          : ((p.firstName || '')[0] || '') + ((p.lastName || '')[0] || '');
        const fullName = (p.firstName || '') + ' ' + (p.lastName || '');
        const isDirector = Portal._isTourDirector(p);

        // One heading above the tour-director block, which the sort put last.
        let heading = '';
        if (isDirector && !directorHeadingDone) {
          directorHeadingDone = true;
          heading = `<div class="pax-group-divider">Odisea tour directors &bull; travelling with the group, not charged to you</div>`;
        }

        // Try to match passenger to an individual client invoice by name. Tour directors
        // have no invoice by design, so "No Invoice" would read as a missing payment.
        // Payment tags come from organiser invoices; a family's own payments
        // live on its Payments page, so no "No Invoice" tag here.
        const paymentStatus = isDirector
          ? '<span class="pax-tag pax-tag-green">Not charged</span>'
          : ((Portal._paymentsVisible() && !isFamily) ? this._getPaymentStatus(fullName) : '');

        // Passport status
        let passportTag = '';
        if (p.passportNumber) {
          if (p.passportExpiry) {
            const exp = Portal._day(p.passportExpiry);
            if (exp < new Date()) passportTag = '<span class="pax-tag pax-tag-red">Expired</span>';
            else if (Portal._paxPassportTooSoon(p)) passportTag = '<span class="pax-tag pax-tag-red">Expires too soon for this trip</span>';
            else passportTag = '<span class="pax-tag pax-tag-green">Valid</span>';
          } else {
            passportTag = '<span class="pax-tag pax-tag-gray">No Expiry</span>';
          }
        } else {
          passportTag = '<span class="pax-tag pax-tag-red">No Passport</span>';
        }

        const searchTokens = [p.firstName || '', p.lastName || '', p.family || ''].join(' ');
        return `
          ${heading}
          <div class="pax-card-detail${isDirector ? ' pax-card-director' : ''}" data-search-tokens="${Portal._escapeAttr(searchTokens)}" onclick="Portal.togglePaxDetail('pax-${p.id}')">
            <div class="pax-card-main">
              <input type="checkbox" class="pax-select-cb" data-pax-id="${p.id}" onclick="event.stopPropagation();Portal.togglePaxSelect('${p.id}',this.checked)" style="width:16px;height:16px;accent-color:var(--navy);flex-shrink:0;cursor:pointer">
              <div class="pax-avatar">${initials.toUpperCase() || '?'}</div>
              <div class="pax-info">
                <div class="pax-name"${p._placeholder ? ' style="color:var(--gray-400);font-style:italic"' : ''}>${Portal._escapeHtml(Portal._paxDisplayName(p))}</div>
                <div class="pax-detail">
                  ${p.nationality || 'No nationality'}${p.dateOfBirth ? ' &bull; ' + Portal._fmtDate(p.dateOfBirth) : ''}
                </div>
                ${(() => {
                  const missing = Portal._paxMissing(p);
                  if (!missing.length) return '';
                  const shown = missing.slice(0, 3).join(', ');
                  return '<div class="pax-detail" style="color:#c0392b;font-size:0.78rem;margin-top:2px">Still needed: ' +
                         Portal._escapeHtml(shown) + (missing.length > 3 ? ' +' + (missing.length - 3) + ' more' : '') + '</div>';
                })()}
                ${p.groupBreakdown ? '<div class="pax-detail" style="color:var(--gray-400);font-size:0.78rem;margin-top:2px">Group: ' + Portal._escapeHtml(p.groupBreakdown) + '</div>' : ''}
                <div class="pax-tags">
                  ${travelTag(p)}
                  ${p.role ? '<span class="pax-tag pax-tag-role-' + Portal._roleSlug(p.role) + '">' + Portal._escapeHtml(p.role.toUpperCase() === 'TOUR DIRECTOR' ? 'TOUR DIRECTOR' : p.role) + '</span>' : ''}
                  ${p.family ? '<span class="pax-tag pax-tag-family">' + Portal._escapeHtml(p.family) + '</span>' : ''}
                  ${paymentStatus}
                  ${passportTag}
                  ${p.dietary ? '<span class="pax-tag pax-tag-blue">' + Portal._escapeHtml(p.dietary) + '</span>' : ''}
                  ${p.medical ? '<span class="pax-tag pax-tag-amber">Medical Note</span>' : ''}
                </div>
              </div>
              <div class="pax-chevron">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </div>
            </div>
            <div class="pax-detail-panel" id="pax-${p.id}" style="display:none" onclick="event.stopPropagation()">
              <div class="pax-detail-grid">
                <div class="pax-field"><span class="pax-field-label">Full Name</span><span class="pax-field-value">${Portal._escapeHtml(Portal._paxDisplayName(p))}</span></div>
                <div class="pax-field"><span class="pax-field-label">Role</span><span class="pax-field-value">${p.role || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Family / Group</span><span class="pax-field-value">${p.family || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Date of Birth</span><span class="pax-field-value">${p.dateOfBirth ? Portal._fmtDate(p.dateOfBirth) : '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Sex</span><span class="pax-field-value">${p.sex || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Nationality</span><span class="pax-field-value">${p.nationality || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Passport</span><span class="pax-field-value">${p.passportNumber || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Issued by</span><span class="pax-field-value">${p.passportCountry || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Passport Issued</span><span class="pax-field-value">${p.passportIssueDate ? Portal._fmtDate(p.passportIssueDate) : '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Passport Expiry</span><span class="pax-field-value">${p.passportExpiry ? Portal._fmtDate(p.passportExpiry) : '\u2014'}</span></div>
                ${Portal._portalMode === 'family' ? `<div class="pax-field"><span class="pax-field-label">Email</span><span class="pax-field-value">${Portal._escapeHtml(p.email || '\u2014')}</span></div>` : ''}
                <div class="pax-field"><span class="pax-field-label">Mobile</span><span class="pax-field-value">${Portal._escapeHtml(p.mobile || '\u2014')}</span></div>
                <div class="pax-field"><span class="pax-field-label">Dietary</span><span class="pax-field-value">${p.dietary || '\u2014'}</span></div>
                <div class="pax-field full-width"><span class="pax-field-label">Medical Info</span><span class="pax-field-value">${p.medical || '\u2014'}</span></div>
                <div class="pax-field full-width"><span class="pax-field-label">Emergency Contact</span><span class="pax-field-value">${p.emergencyContact || '\u2014'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Room</span><span class="pax-field-value">${p.room || 'Unassigned'}</span></div>
                <div class="pax-field"><span class="pax-field-label">Registered</span><span class="pax-field-value">${p.createdAt ? Portal._fmtDate(p.createdAt) : '\u2014'}</span></div>
                ${p.groupBreakdown ? '<div class="pax-field full-width"><span class="pax-field-label">Family Group</span><span class="pax-field-value">' + Portal._escapeHtml(p.groupBreakdown) + '</span></div>' : ''}
              </div>
              <div class="pax-detail-actions">
                <button class="btn-primary btn-sm" onclick="event.stopPropagation();Portal.showPassengerForm('${p.id}')">Edit</button>
                <button class="btn-outline btn-sm" style="border-color:var(--red);color:var(--red)" onclick="event.stopPropagation();Portal.deletePassenger('${p.id}')">Remove</button>
                <button class="btn-outline btn-sm" onclick="event.stopPropagation();Portal.togglePaxDetail('pax-${p.id}')">Close</button>
              </div>
            </div>
          </div>`;
      }).join('');
      html += `</div>`;
    } else {
      html += '<div class="empty-state"><p>No passengers registered yet. Be the first to register!</p></div>';
    }
    if (tbc.unregistered.length) {
      const roleName = { player: 'Player', sibling: 'Sibling', adult: 'Adult' };
      const esc = v => Portal._escapeHtml(String(v || ''));
      html += `<div style="margin-top:1rem;background:white;border-radius:var(--radius-lg);padding:0.9rem 1.1rem;box-shadow:var(--shadow)">
        <div style="font-weight:700;color:var(--navy);font-size:0.9rem;margin-bottom:0.3rem">Not registered yet</div>
        <p style="font-size:0.78rem;color:var(--gray-400);margin:0 0 0.4rem">Travelers from the Who is travelling list with no passenger details yet. TBC travelers only need details once confirmed.</p>
        ${tbc.unregistered.map(x => `<div style="display:flex;justify-content:space-between;gap:0.5rem;padding:0.35rem 0;border-top:1px solid var(--gray-100);font-size:0.85rem">
          <span><strong>${esc(x.label || roleName[x.role])}</strong> <span style="color:var(--gray-400)">${roleName[x.role]}${x.family ? ' &middot; ' + esc(x.family) : ''}</span></span>
          ${x.status === 'confirmed' ? '<span class="pax-tag pax-tag-green">Confirmed</span>' : (x.closed ? '<span class="pax-tag pax-tag-gray">Not travelling</span>' : '<span class="pax-tag pax-tag-amber">TBC</span>')}</div>`).join('')}
      </div>`;
    }

    container.innerHTML = html;
  },

  // Travelers' Confirmed / TBC status for the passenger list. The family uses
  // its own plan; the organiser, guide and Odisea read every family's copy in
  // familyPaid (no prices) plus the family's choices.
  async _paxTravelStatus(passengers) {
    const out = { byPax: new Map(), unregistered: [] };
    try {
      const fams = {};
      if (this._portalMode === 'family') {
        const pay = this._familyPayment;
        if (!pay || !FamilyPlan.isDynamic(pay)) return out;
        fams[String(this._familyId)] = FamilyPlan.compute(pay, this._familyChoices || {}).places;
      } else {
        const col = name => DB.firestore.collection('tours').doc(String(this.tourId)).collection(name).get()
          .then(snap => { const o = {}; snap.forEach(d => { o[d.id] = d.data() || {}; }); return o; }).catch(() => ({}));
        const [paid, choices] = await Promise.all([col('familyPaid'), col('familyChoices')]);
        Object.entries(paid).forEach(([fid, f]) => {
          const ppl = FamilyPlan.people(f.places, choices[fid] || {}, f.tbcDeadline);
          if (ppl.length) fams[fid] = ppl;
        });
      }
      const names = {};
      ((this.tourData && this.tourData.individualClients) || []).forEach(ic => { names[String(ic.id)] = ic.name || ''; });
      Object.entries(fams).forEach(([fid, ppl]) => {
        const mine = (passengers || []).filter(p => String(p.familyId || '') === fid && !Portal._isTourDirector(p));
        const m = FamilyPlan.match(ppl, mine);
        m.byPax.forEach((v, k) => out.byPax.set(k, v));
        m.unmatched.forEach(x => out.unregistered.push(Object.assign({}, x, { family: this._portalMode === 'family' ? '' : names[fid] })));
      });
    } catch (e) { console.warn('Travel status failed:', e.message); }
    return out;
  },

  // Odisea's own people on the trip. They occupy a bed and appear on the hotel
  // rooming lists, but they are not a client place and are never invoiced.
  _isTourDirector(p) {
    return String((p && p.role) || '').toLowerCase() === 'tour director';
  },

  // What "done" actually means for a traveller: everything the airline, the
  // hotel and Spanish immigration need. Counting rows instead of contents is
  // how a family ends up looking at a green 100% bar with no passport on file.
  PAX_REQUIRED: [
    ['firstName', 'given name'],
    ['lastName', 'surname'],
    ['dateOfBirth', 'date of birth'],
    ['sex', 'sex'],
    ['nationality', 'nationality'],
    ['passportNumber', 'passport number'],
    ['passportIssueDate', 'passport issue date'],
    ['passportExpiry', 'passport expiry'],
    ['passportCountry', 'issuing country']
  ],

  // A roster stub is never complete, however many fields it happens to carry -
  // the names on it are the player's, copied across when the roster was built.
  _paxMissing(p) {
    if (!p) return Portal.PAX_REQUIRED.map(f => f[1]);
    if (p._placeholder) return Portal.PAX_REQUIRED.map(f => f[1]);
    return Portal.PAX_REQUIRED
      .filter(([key]) => !String(p[key] == null ? '' : p[key]).trim())
      .map(f => f[1]);
  },

  _paxComplete(p) {
    return Portal._paxMissing(p).length === 0;
  },

  // Schengen: the passport must stay valid 3 months after leaving, so the
  // date comes from this trip's end date (it used to be hardcoded for one tour).
  _passportMinDate() {
    const end = this.tourData && this.tourData.endDate ? Portal._day(this.tourData.endDate) : null;
    if (!end || isNaN(end)) return null;
    const d = new Date(end); d.setMonth(d.getMonth() + 3);
    return d.toISOString().slice(0, 10);
  },

  _paxPassportTooSoon(p) {
    const min = Portal._passportMinDate();
    if (!p || !p.passportExpiry || !min) return false;
    return p.passportExpiry < min;
  },

  // What to call a traveller we have not been told the name of yet.
  _paxDisplayName(p) {
    if (p && p._placeholder && p.placeholderLabel) return p.placeholderLabel;
    const name = [(p && p.firstName) || '', (p && p.lastName) || ''].join(' ').trim();
    return name || 'Traveller (name still needed)';
  },

  // Role names go into a CSS class, so anything that is not a letter becomes a dash.
  _roleSlug(role) {
    return String(role || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  },

  _getPaymentStatus(fullName) {
    const t = this.tourData;
    if (!t || !t.individualClients) return '<span class="pax-tag pax-tag-gray">No Invoice</span>';

    // Try to match by name (fuzzy: check if passenger name contains individual client name or vice versa)
    const nameLower = fullName.toLowerCase().trim();
    const ic = t.individualClients.find(c => {
      const icName = (c.name || '').toLowerCase().trim();
      return icName && (nameLower.includes(icName) || icName.includes(nameLower));
    });

    if (!ic) return '<span class="pax-tag pax-tag-gray">No Invoice</span>';

    // Find matching invoice
    const inv = this._invoices.find(i => i.individualClientRef === ic.id && i.tourId === t.id);
    if (!inv) return '<span class="pax-tag pax-tag-gray">No Invoice</span>';

    const paid = (inv.payments || []).reduce((s, p) => s + Number(p.amount), 0);
    const amount = Number(inv.amount) || 0;
    if (paid >= amount) return '<span class="pax-tag pax-tag-green">Paid</span>';
    if (paid > 0) return '<span class="pax-tag pax-tag-amber">Partial (' + Math.round(paid/amount*100) + '%)</span>';
    return '<span class="pax-tag pax-tag-red">Unpaid</span>';
  },

  togglePaxDetail(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isOpen = el.style.display !== 'none';
    // Close all others
    document.querySelectorAll('.pax-detail-panel').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.pax-card-detail').forEach(c => c.classList.remove('expanded'));
    if (!isOpen) {
      el.style.display = 'block';
      el.closest('.pax-card-detail').classList.add('expanded');
    }
  },

  _filterPaxList(query) {
    const q = (query || '').toLowerCase().trim();
    document.querySelectorAll('.pax-card-detail').forEach(card => {
      if (!q) { card.style.display = ''; return; }
      const tokens = (card.dataset.searchTokens || '').toLowerCase();
      card.style.display = tokens.includes(q) ? '' : 'none';
    });
  },

  _filterRoomPlan(query) {
    const q = (query || '').toLowerCase().trim();
    document.querySelectorAll('.rp-guest, .rp-unassigned-pax').forEach(el => {
      if (!q) { el.style.display = ''; return; }
      const tokens = (el.dataset.searchTokens || '').toLowerCase();
      el.style.display = tokens.includes(q) ? '' : 'none';
    });
    // Hide rooms with no visible guests when searching
    document.querySelectorAll('.rp-room').forEach(room => {
      if (!q) { room.style.display = ''; return; }
      const visible = room.querySelectorAll('.rp-guest:not([style*="display: none"])').length;
      room.style.display = visible ? '' : 'none';
    });
  },

  showPassengerForm(editId) {
    const formContainer = document.getElementById('pax-form-container');
    if (!formContainer) return;

    // If editing, find existing passenger data
    let p = {};
    if (editId) {
      p = this._passengers.find(x => x.id === editId) || {};
    }

    const isEdit = !!editId;

    // Get unique family names for datalist
    const families = [...new Set(this._passengers.map(x => x.family).filter(Boolean))];

    formContainer.innerHTML = `
      <form class="pax-form" style="position:relative" onsubmit="Portal.savePassenger(event, '${editId || ''}')">
        <button type="button" aria-label="Close" onclick="document.getElementById('pax-form-container').innerHTML=''"
          style="position:absolute;top:0.6rem;right:0.6rem;background:none;border:none;font-size:1.6rem;line-height:1;color:var(--gray-400);cursor:pointer;padding:0.2rem 0.5rem">&times;</button>
        <h3>${isEdit ? 'Edit Passenger' : 'Register Passenger'}</h3>
        <div class="form-row form-row-2">
          <div class="form-group"><label>Given name(s) *</label><input id="pf-first" required value="${Portal._escapeAttr(p._placeholder ? '' : (p.firstName || ''))}"></div>
          <div class="form-group"><label>Surname(s) *</label><input id="pf-last" required value="${Portal._escapeAttr(p._placeholder ? '' : (p.lastName || ''))}"></div>
        </div>
        <p style="margin:-0.4rem 0 0.9rem;color:var(--gray-400);font-size:0.75rem;line-height:1.4">
          Exactly as printed on the passport, including every middle name.
          ${p._placeholder ? '<strong style="color:var(--red)">This is a placeholder we created from the roster — please replace it with the real traveller.</strong>' : ''}
        </p>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label>Role *</label>
            <select id="pf-role">
              <option value="Player" ${(p.role||'')==='Player'?'selected':''}>Player</option>
              <option value="Sibling" ${(p.role||'')==='Sibling'?'selected':''}>Sibling</option>
              <option value="Adult" ${(p.role||'')==='Adult'?'selected':''}>Adult</option>
              <option value="Coach" ${(p.role||'')==='Coach'?'selected':''}>Coach</option>
              ${(p.role === 'Tour Director' || this._isAdmin) ? `<option value="Tour Director" ${(p.role||'')==='Tour Director'?'selected':''}>Tour Director (Odisea, not charged)</option>` : ''}
            </select>
          </div>
          <div class="form-group">
            <label>${Portal._t('familyGroup')}</label>
            ${(this._portalMode === 'family' && this._familyData)
              ? `<input id="pf-family" value="${Portal._escapeAttr(this._familyData.name || p.family || '')}" readonly style="background:var(--gray-50);color:var(--gray-400)">`
              : `<input id="pf-family" list="family-list" placeholder="e.g. Smith Family" value="${Portal._escapeAttr(p.family || '')}">
            <datalist id="family-list">${families.map(f => '<option value="' + Portal._escapeAttr(f) + '">').join('')}</datalist>`}
          </div>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group"><label>Date of Birth</label><input id="pf-dob" type="date" value="${p.dateOfBirth || ''}"></div>
          <div class="form-group">
            <label>Sex as shown on passport</label>
            <select id="pf-sex">
              <option value="" ${!p.sex ? 'selected' : ''}>—</option>
              <option value="M" ${p.sex === 'M' ? 'selected' : ''}>M</option>
              <option value="F" ${p.sex === 'F' ? 'selected' : ''}>F</option>
              <option value="X" ${p.sex === 'X' ? 'selected' : ''}>X</option>
            </select>
          </div>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group"><label>Nationality</label><input id="pf-nationality" placeholder="e.g. United States" value="${Portal._escapeAttr(p.nationality || '')}"></div>
          <div class="form-group"><label>Country that issued the passport</label><input id="pf-passport-country" placeholder="e.g. United States" value="${Portal._escapeAttr(p.passportCountry || '')}"></div>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label>Passport Number</label>
            <input id="pf-passport" placeholder="No spaces" value="${Portal._escapeAttr(p.passportNumber || '')}">
          </div>
          <div class="form-group"><label>Passport Issue Date</label><input id="pf-passport-issue" type="date" value="${p.passportIssueDate || ''}"></div>
        </div>
        <div class="form-row form-row-2">
          <div class="form-group">
            <label>Passport Expiry</label>
            <input id="pf-passport-exp" type="date" value="${p.passportExpiry || ''}">
            ${Portal._passportMinDate() ? `<small style="color:var(--gray-400);font-size:0.72rem;line-height:1.3;display:block;margin-top:0.25rem">
              ${Portal._t('passportValidUntil')} ${Portal._fmtDate(Portal._passportMinDate())}.
            </small>` : ''}
          </div>
          <div class="form-group"><label>Mobile (with country code)</label><input id="pf-mobile" type="tel" placeholder="+1 808 555 0123" value="${Portal._escapeAttr(p.mobile || '')}"></div>
        </div>
        <div class="form-group"><label>Email (adults only)</label><input id="pf-email" type="email" placeholder="Leave blank for children" value="${Portal._escapeAttr(p.email || '')}"></div>
        <div class="form-group"><label>Dietary Requirements</label><input id="pf-dietary" placeholder="e.g. Vegetarian, Gluten-free" value="${Portal._escapeAttr(p.dietary || '')}"></div>
        <div class="form-group"><label>Medical Information</label><textarea id="pf-medical" rows="2" placeholder="Allergies, medications, conditions...">${Portal._escapeHtml(p.medical || '')}</textarea></div>
        <div class="form-group"><label>Emergency Contact</label><input id="pf-emergency" placeholder="Name and phone number" value="${Portal._escapeAttr(p.emergencyContact || '')}"></div>
        <div class="pax-form-actions">
          <button type="submit" class="btn-primary">${isEdit ? 'Update Passenger' : 'Save Passenger'}</button>
          <button type="button" class="btn-outline" onclick="document.getElementById('pax-form-container').innerHTML=''">Cancel</button>
        </div>
      </form>`;
    formContainer.scrollIntoView({ behavior: 'smooth' });
  },

  // Returns true if the current portal session is allowed to mutate the
  // given passenger record. Tour-mode (group leader) can edit anyone; family
  // mode can only edit passengers tagged with their familyId (or whose
  // family name matches their family name as a legacy fallback).
  _canEditPassenger(passenger) {
    if (this._portalMode !== 'family' || !this._familyId) return true;
    if (!passenger) return false;
    if (passenger.familyId && String(passenger.familyId) === String(this._familyId)) return true;
    const myFamily = (this._familyData && this._familyData.name || '').toLowerCase().trim();
    if (myFamily && passenger.family && passenger.family.toLowerCase().trim() === myFamily) return true;
    return false;
  },

  async savePassenger(event, editId) {
    event.preventDefault();

    const submitBtn = event.target.querySelector('button[type="submit"]');
    const cancelBtn = event.target.querySelector('button[type="button"]');
    const origLabel = editId ? 'Update Passenger' : 'Save Passenger';

    // Disable entire form while saving
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Saving...'; }
    if (cancelBtn) cancelBtn.disabled = true;

    try {
      // Block family sessions from editing somebody else's passenger.
      if (editId) {
        const existing = this._passengers.find(p => String(p.id) === String(editId));
        if (!this._canEditPassenger(existing)) {
          alert('You can only edit passengers in your own family.');
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
          if (cancelBtn) cancelBtn.disabled = false;
          return;
        }
      }

      const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
      const passenger = {
        firstName: val('pf-first').trim(),
        lastName: val('pf-last').trim(),
        role: val('pf-role'),
        family: val('pf-family').trim(),
        dateOfBirth: val('pf-dob'),
        sex: val('pf-sex'),
        nationality: val('pf-nationality').trim(),
        passportNumber: val('pf-passport').replace(/\s+/g, '').trim(),
        passportIssueDate: val('pf-passport-issue'),
        passportExpiry: val('pf-passport-exp'),
        passportCountry: val('pf-passport-country').trim(),
        email: val('pf-email').trim(),
        mobile: val('pf-mobile').trim(),
        dietary: val('pf-dietary').trim(),
        medical: val('pf-medical').trim(),
        emergencyContact: val('pf-emergency').trim(),
        // A real person has been entered, so this row is no longer a roster stub.
        _placeholder: false,
        placeholderLabel: '',
        source: 'portal'
      };

      if (this._portalMode === 'family' && this._familyId) {
        // Pin the new/updated passenger to this family — don't trust the form
        // input for familyId, and override the family-name field so a family
        // session can't reassign a passenger to a different family.
        passenger.familyId = this._familyId;
        if (this._familyData && this._familyData.name) {
          passenger.family = this._familyData.name;
        }
      }

      if (!passenger.firstName || !passenger.lastName) {
        alert('First and last name are required.');
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
        if (cancelBtn) cancelBtn.disabled = false;
        return;
      }

      let result;
      if (editId) {
        result = await DB.updateTourPassenger(this.tourId, editId, passenger);
      } else {
        result = await DB.saveTourPassenger(this.tourId, passenger);
      }

      if (result) {
        // Show success toast
        this._showToast(editId ? 'Passenger updated!' : 'Passenger saved!');
        const savedId = result.id;
        await this.renderPassengers();
        // Refresh the Trip Preparation count after add/edit too.
        this._renderOverviewChecklist();
        // Scroll to and highlight the saved passenger
        if (savedId) {
          const el = document.getElementById('pax-' + savedId);
          if (el) {
            const card = el.closest('.pax-card-detail');
            if (card) {
              card.scrollIntoView({ behavior: 'smooth', block: 'center' });
              card.style.outline = '2px solid var(--green)';
              card.style.outlineOffset = '2px';
              setTimeout(() => { card.style.outline = ''; card.style.outlineOffset = ''; }, 2000);
            }
          }
        }
      } else {
        alert('Failed to save passenger. Please check your connection and try again.');
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
        if (cancelBtn) cancelBtn.disabled = false;
      }
    } catch (err) {
      console.error('savePassenger error:', err);
      alert('Error saving passenger: ' + (err.message || 'Unknown error'));
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
      if (cancelBtn) cancelBtn.disabled = false;
    }
  },

  async deletePassenger(passengerId) {
    const p = this._passengers.find(x => x.id === passengerId);
    if (!this._canEditPassenger(p)) {
      alert('You can only remove passengers in your own family.');
      return;
    }
    const name = p ? (p.firstName + ' ' + p.lastName).trim() : 'this passenger';
    if (!confirm('Remove ' + name + '? This cannot be undone.')) return;

    // Show loading on the delete button
    const btn = event && event.target ? event.target : null;
    if (btn) { btn.disabled = true; btn.textContent = 'Removing...'; }

    try {
      // Soft-delete: mark as removed (public cannot hard-delete per Firestore rules)
      const docRef = DB.firestore.collection('tours').doc(this.tourId)
        .collection('passengers').doc(passengerId);
      await docRef.update({ _removed: true, _removedAt: new Date().toISOString() });
      this._showToast(name + ' removed');
      // Drop from the in-memory cache so the next render is correct even if
      // Firestore lags, and refresh the overview checklist count.
      this._passengers = (this._passengers || []).filter(x => String(x.id) !== String(passengerId));
      this.renderPassengers();
      this._renderOverviewChecklist();
    } catch (err) {
      alert('Error removing passenger: ' + (err.message || 'Unknown error'));
      if (btn) { btn.disabled = false; btn.textContent = 'Remove'; }
    }
  },

  _selectedPax: new Set(),

  toggleSelectAll(checked) {
    document.querySelectorAll('.pax-select-cb').forEach(cb => { cb.checked = checked; });
    this._selectedPax.clear();
    if (checked) {
      const isFamily = this._portalMode === 'family' && this._familyData;
      let passengers = this._passengers;
      if (isFamily) {
        const familyName = (this._familyData.name || '').toLowerCase().trim();
        passengers = passengers.filter(p =>
          (p.familyId && String(p.familyId) === String(this._familyId)) ||
          (p.family && familyName && p.family.toLowerCase().trim() === familyName)
        );
      }
      passengers.forEach(p => this._selectedPax.add(p.id));
    }
    this._updateSelectUI();
  },

  togglePaxSelect(id, checked) {
    if (checked) this._selectedPax.add(id);
    else this._selectedPax.delete(id);
    // Update "Select All" checkbox state
    const allCbs = document.querySelectorAll('.pax-select-cb');
    const selectAllCb = document.getElementById('pax-select-all');
    if (selectAllCb) selectAllCb.checked = allCbs.length > 0 && [...allCbs].every(cb => cb.checked);
    this._updateSelectUI();
  },

  _updateSelectUI() {
    const count = this._selectedPax.size;
    const btn = document.getElementById('pax-delete-selected-btn');
    const countEl = document.getElementById('pax-selected-count');
    if (btn) btn.style.display = count > 0 ? '' : 'none';
    if (countEl) countEl.textContent = count;
    // Hide warning if deselected everything
    if (count === 0) {
      const warning = document.getElementById('pax-delete-warning');
      if (warning) warning.style.display = 'none';
    }
  },

  showDeleteSelectedWarning() {
    const count = this._selectedPax.size;
    if (!count) return;
    const warning = document.getElementById('pax-delete-warning');
    if (!warning) return;
    warning.style.display = 'block';
    warning.innerHTML = `
      <div style="background:#FEF2F2;border:2px solid var(--red);border-radius:var(--radius-lg);padding:1.2rem;margin-bottom:1rem">
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.8rem">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <strong style="color:var(--red);font-size:1rem">Delete ${count} passenger${count !== 1 ? 's' : ''}?</strong>
        </div>
        <p style="font-size:0.85rem;color:var(--gray-600);margin-bottom:1rem">This action <strong>cannot be undone</strong>. All selected passenger records will be permanently removed.</p>
        <div style="display:flex;gap:0.5rem">
          <button class="btn-outline btn-sm" style="border-color:var(--gray-300);color:var(--gray-500)" onclick="document.getElementById('pax-delete-warning').style.display='none'">Cancel</button>
          <button id="pax-confirm-delete-btn" class="btn-sm" style="background:var(--red);color:white;border:none;padding:0.4rem 1rem;border-radius:var(--radius);font-weight:600;cursor:pointer" onclick="Portal.deleteSelectedPassengers()">Yes, delete ${count} passenger${count !== 1 ? 's' : ''}</button>
        </div>
      </div>`;
    warning.scrollIntoView({ behavior: 'smooth', block: 'center' });
  },

  async deleteSelectedPassengers() {
    // Filter to only what the current session is allowed to delete — a
    // family session that somehow selected another family's passengers will
    // silently skip them instead of nuking the bulk delete entirely.
    const allIds = [...this._selectedPax];
    const ids = allIds.filter(id => {
      const p = this._passengers.find(x => String(x.id) === String(id));
      return this._canEditPassenger(p);
    });
    const skipped = allIds.length - ids.length;
    if (!ids.length) {
      alert(skipped ? 'None of the selected passengers belong to your family.' : 'No passengers selected.');
      return;
    }

    const btn = document.getElementById('pax-confirm-delete-btn');
    const cancelBtn = btn ? btn.previousElementSibling : null;
    if (btn) { btn.disabled = true; btn.textContent = 'Deleting... 0/' + ids.length; }
    if (cancelBtn) cancelBtn.style.display = 'none';

    let deleted = 0;
    let failed = 0;
    let lastError = '';
    for (let i = 0; i < ids.length; i++) {
      try {
        // Soft-delete: mark as removed (public cannot hard-delete per Firestore rules)
        const docRef = DB.firestore.collection('tours').doc(this.tourId)
          .collection('passengers').doc(ids[i]);
        await docRef.update({ _removed: true, _removedAt: new Date().toISOString() });
        deleted++;
      } catch (e) {
        failed++;
        lastError = e.message || 'Unknown error';
        console.error('Delete failed for', ids[i], e);
      }
      if (btn) btn.textContent = 'Deleting... ' + (i + 1) + '/' + ids.length;
    }

    this._selectedPax.clear();
    // Drop from the in-memory cache so renders are correct even before
    // Firestore propagates, and refresh the overview checklist count.
    const deletedSet = new Set(ids.map(String));
    this._passengers = (this._passengers || []).filter(x => !deletedSet.has(String(x.id)));
    this._renderOverviewChecklist();

    if (failed > 0 && deleted === 0) {
      alert('Failed to delete passengers. Error: ' + lastError + '\n\nPlease check your connection and try again.');
      if (btn) { btn.disabled = false; btn.textContent = 'Retry'; }
      if (cancelBtn) cancelBtn.style.display = '';
    } else {
      this._showToast(deleted + ' passenger' + (deleted !== 1 ? 's' : '') + ' deleted' + (failed ? ' (' + failed + ' failed)' : ''));
      this.renderPassengers();
    }
  },

  _showToast(message) {
    let toast = document.getElementById('portal-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portal-toast';
      toast.style.cssText = 'position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);background:var(--navy);color:white;padding:0.6rem 1.2rem;border-radius:var(--radius-lg);font-size:0.88rem;font-weight:600;z-index:9999;opacity:0;transition:opacity 0.3s;pointer-events:none;box-shadow:var(--shadow-lg)';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
  },

  /* ============================================================
     ROOM PLAN — assign passengers to rooms + download
     ============================================================ */
  _roomPlan: [],

  _roomTypeLabel(count) {
    if (count === 1) return 'Single Room';
    if (count === 2) return 'Twin Room';
    if (count === 3) return 'Triple Room';
    if (count === 4) return 'Quadruple Room';
    return count + '-Person Room';
  },

  async renderRoomPlan() {
    const container = document.getElementById('section-roomplan');
    container.innerHTML = `
      <div class="section-header">
        <h2>Room Plan</h2>
        <p>Assign passengers to rooms for hotel bookings</p>
      </div>
      <div style="text-align:center;padding:2rem"><div class="spinner"></div></div>`;

    // Load passengers if not loaded
    if (!this._passengers.length) {
      this._passengers = (await DB.getTourPassengers(this.tourId)).filter(p => !p._removed);
    }

    // Load room plan from tour doc
    this._roomPlan = this.tourData.roomPlan || [];

    const paxSorter = (a, b) => {
      const la = (a.lastName || '').toLowerCase();
      const lb = (b.lastName || '').toLowerCase();
      if (la !== lb) return la < lb ? -1 : 1;
      const fa = (a.firstName || '').toLowerCase();
      const fb = (b.firstName || '').toLowerCase();
      return fa < fb ? -1 : fa > fb ? 1 : 0;
    };
    const passengers = this._passengers.slice().sort(paxSorter);
    const assigned = new Set();
    this._roomPlan.forEach(room => (room.passengers || []).forEach(id => assigned.add(id)));
    const unassigned = passengers.filter(p => !assigned.has(p.id));

    // A room is Odisea's own when everyone in it is a tour director. Those rooms are on
    // the hotel rooming list but not on the client's bill, so they go last and get a badge.
    const directorIds = new Set(passengers.filter(p => Portal._isTourDirector(p)).map(p => p.id));
    const isDirectorRoom = (room) => {
      const ids = room.passengers || [];
      return ids.length > 0 && ids.every(id => directorIds.has(id));
    };
    const clientRooms = this._roomPlan.filter(r => !isDirectorRoom(r));
    const directorRooms = this._roomPlan.filter(isDirectorRoom);
    const clientPaxCount = passengers.filter(p => !directorIds.has(p.id)).length;
    const unassignedClient = unassigned.filter(p => !directorIds.has(p.id));

    // Group unassigned by family
    const familyGroups = {};
    const noFamily = [];
    unassigned.forEach(p => {
      if (p.family) {
        if (!familyGroups[p.family]) familyGroups[p.family] = [];
        familyGroups[p.family].push(p);
      } else {
        noFamily.push(p);
      }
    });

    // Family-mode portal sessions get a read-only view: group leader / coach
    // owns the group room plan, individual families should not be able to
    // shuffle other people's rooms.
    const isFamilyMode = this._portalMode === 'family' && this._familyId;

    container.innerHTML = `
      <div class="section-header">
        <h2>Room Plan</h2>
        <p>${clientRooms.length} room${clientRooms.length!==1?'s':''} for your group${directorRooms.length ? ' + ' + directorRooms.length + ' Odisea tour director room' + (directorRooms.length>1?'s':'') + ' (not charged)' : ''} &bull; ${clientPaxCount - unassignedClient.length} assigned &bull; ${unassignedClient.length} unassigned${isFamilyMode ? ' &bull; <span style="color:var(--gray-400)">read-only</span>' : ''}</p>
      </div>

      ${isFamilyMode ? `
        <div style="background:#fff8e1;border:1.5px solid #ffe082;border-radius:var(--radius-lg);padding:0.8rem 1rem;margin-bottom:1rem;display:flex;gap:0.6rem;align-items:flex-start">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b8860b" stroke-width="2" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <p style="font-size:0.82rem;color:#5a3d00;line-height:1.5;margin:0">Read-only view. Room assignments are managed by your group leader. To request a change, contact them or use the Messages tab.</p>
        </div>
      ` : `
        <div class="rp-actions">
          <button class="btn-primary btn-sm" onclick="Portal.addRoom()">+ Add Room</button>
          <button class="btn-outline btn-sm" onclick="Portal.autoAssignRooms()">Auto-Assign</button>
          ${this._isAdmin ? '<button class="btn-outline btn-sm" style="border-color:#c62828;color:#c62828" onclick="Portal.autoAssignByLastName()" title="Admin only — groups passengers into rooms by last name and downloads Excel">Group by Last Name + Download Excel (Admin)</button>' : ''}
          ${this._roomPlan.length ? '<button class="btn-outline btn-sm" onclick="Portal.downloadRoomPlan()">Download PDF</button><button class="btn-outline btn-sm" onclick="Portal.downloadRoomPlanExcel()">Download CSV</button>' : ''}
        </div>
      `}

      ${passengers.length ? `<div style="margin:0.4rem 0 1rem;position:relative">
        <input id="rp-search" placeholder="Search by first, last or family name..." oninput="Portal._filterRoomPlan(this.value)"
          style="width:100%;padding:0.6rem 0.85rem 0.6rem 2.2rem;border:1.5px solid var(--gray-200);border-radius:var(--radius);font-size:0.9rem;outline:none;background:#fff">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" stroke-width="2" style="position:absolute;left:0.7rem;top:50%;transform:translateY(-50%);pointer-events:none"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </div>` : ''}

      ${this._roomPlan.length ? `${isFamilyMode ? '' : '<div class="rp-drag-hint">Tip: drag passengers between rooms to reassign. Drop on the unassigned area to remove.</div>'}<div class="rp-rooms">
        ${clientRooms.concat(directorRooms).map(room => {
          // Render order puts Odisea's rooms last, but the handlers below still need the
          // room's real position in this._roomPlan, so carry the original index.
          const ri = this._roomPlan.indexOf(room);
          const roomPax = (room.passengers || []).map(id => passengers.find(p => p.id === id)).filter(Boolean).sort(paxSorter);
          const roomName = Portal._escapeHtml(room.name || 'Room ' + (ri+1));
          const dirRoom = isDirectorRoom(room);
          return `
            <div class="rp-room${dirRoom ? ' rp-room-director' : ''}" data-room-idx="${ri}">
              <div class="rp-room-header">
                <div class="rp-room-num">
                  ${isFamilyMode
                    ? `<span class="rp-room-name-static" style="font-weight:600;color:var(--navy)">${roomName}</span>`
                    : `<input value="${Portal._escapeAttr(room.name || 'Room ' + (ri+1))}" class="rp-room-name-input" onchange="Portal.updateRoomName(${ri},this.value)" onclick="event.stopPropagation()">`}
                </div>
                ${dirRoom ? '<span class="rp-room-director-badge">Odisea &bull; not charged</span>' : ''}
                <span class="rp-room-type">${Portal._roomTypeLabel(roomPax.length)}</span>
                <span class="rp-room-count">${roomPax.length} guest${roomPax.length!==1?'s':''}</span>
                ${isFamilyMode ? '' : `<button class="rp-room-delete" onclick="Portal.removeRoom(${ri})" title="Remove room">&times;</button>`}
              </div>
              <div class="rp-room-guests${isFamilyMode ? '' : ' rp-droplist'}" data-room-idx="${ri}">
                ${roomPax.map(p => `
                  <div class="rp-guest" data-pax-id="${p.id}" data-search-tokens="${Portal._escapeAttr([p.firstName||'', p.lastName||'', p.family||''].join(' '))}">
                    <div class="rp-guest-avatar">${((p.firstName||'')[0]||'')+((p.lastName||'')[0]||'')}</div>
                    <div class="rp-guest-info">
                      <div class="rp-guest-name">${p.firstName||''} ${p.lastName||''}</div>
                      <div class="rp-guest-meta">${p.role||''}${p.family?' &bull; '+Portal._escapeHtml(p.family):''}${p.groupBreakdown?' &bull; '+Portal._escapeHtml(p.groupBreakdown):''}</div>
                    </div>
                    ${isFamilyMode ? '' : `<button class="rp-guest-remove" onclick="Portal.removeFromRoom(${ri},'${p.id}')" title="Remove from room">&times;</button>`}
                  </div>
                `).join('')}
                ${!roomPax.length ? `<div class="rp-empty">${isFamilyMode ? 'Empty' : 'Drag someone here'}</div>` : ''}
              </div>
              ${isFamilyMode ? '' : `
                <div class="rp-room-add">
                  <select onchange="Portal.assignToRoom(${ri},this.value);this.value=''" class="rp-assign-select">
                    <option value="">+ Add guest...</option>
                    ${unassigned.map(p => '<option value="' + p.id + '">' + Portal._escapeAttr((p.firstName||'')+' '+(p.lastName||'')) + (p.family?' ('+Portal._escapeAttr(p.family)+')':'') + (p.role?' - '+p.role:'') + '</option>').join('')}
                  </select>
                </div>
              `}
            </div>`;
        }).join('')}
      </div>` : ''}

      <div style="background:var(--gray-50);border:1.5px solid var(--gray-200);border-radius:var(--radius-lg);padding:0.8rem 1rem;margin-bottom:1rem;display:flex;gap:0.6rem;align-items:flex-start">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" stroke-width="2" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p style="font-size:0.82rem;color:var(--gray-500);line-height:1.5;margin:0">Odisea Tours will do its best to accommodate the group as required, however final room arrangements depend on hotel characteristics and availability at the time of booking.</p>
      </div>

      ${(!isFamilyMode || unassigned.length) ? `
        <div class="rp-unassigned">
          <h3 class="rp-unassigned-title">Unassigned Passengers (${unassigned.length})${unassigned.length || isFamilyMode ? '' : ' &mdash; drop here to unassign'}</h3>
          <div class="rp-unassigned-list${isFamilyMode ? '' : ' rp-droplist'}" data-room-idx="-1">
            ${unassigned.length ? unassigned.map(p => `
              <div class="rp-unassigned-pax" data-pax-id="${p.id}" data-search-tokens="${Portal._escapeAttr([p.firstName||'', p.lastName||'', p.family||''].join(' '))}">
                <span class="rp-ua-name">${p.firstName||''} ${p.lastName||''}${p.family?' <span style="color:var(--gray-400);font-weight:400">('+Portal._escapeHtml(p.family)+')</span>':''}${p.groupBreakdown?' <span style="color:var(--gray-400);font-weight:400;font-size:0.78rem"> &bull; '+Portal._escapeHtml(p.groupBreakdown)+'</span>':''}</span>
                <span class="pax-tag pax-tag-role-${(p.role||'player').toLowerCase()}">${p.role||'Player'}</span>
              </div>
            `).join('') : '<div style="color:var(--gray-400);font-size:0.85rem;padding:0.5rem 0">All passengers assigned. Drag here to unassign.</div>'}
          </div>
        </div>
      ` : ''}`;

    // Wire up drag & drop only when the operator/group-leader is in edit mode.
    if (!isFamilyMode) Portal._initRoomPlanDragDrop();
  },

  _initRoomPlanDragDrop() {
    if (typeof Sortable === 'undefined') {
      console.warn('SortableJS not loaded — drag & drop disabled');
      return;
    }
    // Tear down previous instances so we don't leak listeners on re-render
    (this._sortables || []).forEach(s => { try { s.destroy(); } catch(e){} });
    this._sortables = [];

    const opts = {
      group: 'rp-passengers',
      animation: 150,
      ghostClass: 'rp-drag-ghost',
      chosenClass: 'rp-drag-chosen',
      dragClass: 'rp-dragging',
      forceFallback: true,           // consistent behavior across browsers + touch
      fallbackOnBody: true,
      delay: 120,                    // small delay avoids hijacking clicks on buttons
      delayOnTouchOnly: true,
      touchStartThreshold: 5,
      filter: '.rp-guest-remove, .rp-room-name-input, .rp-room-delete, .rp-assign-select, button, input, select',
      preventOnFilter: false,
      onEnd: (evt) => {
        if (!evt.item) return;
        const paxId = evt.item.dataset.paxId;
        if (!paxId) return;
        const toRoomIdx = Number(evt.to?.dataset?.roomIdx);
        // Rebuild the room plan from DOM position so drops between siblings work too
        const newRoomPlan = this._roomPlan.map((r, i) => {
          const listEl = document.querySelector('.rp-droplist[data-room-idx="' + i + '"]');
          if (!listEl) return { ...r, passengers: [] };
          const ids = Array.from(listEl.querySelectorAll('.rp-guest[data-pax-id]'))
            .map(el => el.dataset.paxId);
          return { ...r, passengers: ids };
        });
        this._roomPlan = newRoomPlan;
        this._saveRoomPlan();
      }
    };

    document.querySelectorAll('.rp-droplist').forEach(el => {
      this._sortables.push(Sortable.create(el, opts));
    });
  },

  // Single guard for every room-plan mutator. Returns true if the current
  // portal session is allowed to edit; false if it's a family-scoped session.
  _canEditRoomPlan() {
    return !(this._portalMode === 'family' && this._familyId);
  },

  addRoom() {
    if (!this._canEditRoomPlan()) return;
    this._roomPlan.push({ name: 'Room ' + (this._roomPlan.length + 1), passengers: [] });
    this._saveRoomPlan();
  },

  removeRoom(idx) {
    if (!this._canEditRoomPlan()) return;
    if (!confirm('Remove this room? Guests will become unassigned.')) return;
    this._roomPlan.splice(idx, 1);
    this._saveRoomPlan();
  },

  updateRoomName(idx, name) {
    if (!this._canEditRoomPlan()) return;
    if (this._roomPlan[idx]) this._roomPlan[idx].name = name;
    this._saveRoomPlan(false);
  },

  assignToRoom(roomIdx, passengerId) {
    if (!this._canEditRoomPlan()) return;
    if (!passengerId || !this._roomPlan[roomIdx]) return;
    // Remove from any other room first
    this._roomPlan.forEach(r => { r.passengers = (r.passengers || []).filter(id => id !== passengerId); });
    this._roomPlan[roomIdx].passengers.push(passengerId);
    this._saveRoomPlan();
  },

  removeFromRoom(roomIdx, passengerId) {
    if (!this._canEditRoomPlan()) return;
    if (!this._roomPlan[roomIdx]) return;
    this._roomPlan[roomIdx].passengers = (this._roomPlan[roomIdx].passengers || []).filter(id => id !== passengerId);
    this._saveRoomPlan();
  },

  autoAssignRooms() {
    if (!this._canEditRoomPlan()) return;
    const passengers = this._passengers;
    if (!passengers.length) return;

    // Group by family first, then solo passengers
    const familyGroups = {};
    const solos = [];
    passengers.forEach(p => {
      if (p.family) {
        if (!familyGroups[p.family]) familyGroups[p.family] = [];
        familyGroups[p.family].push(p.id);
      } else {
        solos.push(p.id);
      }
    });

    this._roomPlan = [];
    let roomNum = 1;

    // Each family is split into twin (2) and triple (3) rooms only — never
    // quads or larger. Rule maximizes triples, then twins, and avoids leaving
    // a lone single (a family of 4 -> two twins, a family of 7 -> triple+two
    // twins). Matches the HESA Spain rooming sheet exactly.
    Object.entries(familyGroups).forEach(([family, ids]) => {
      const sizes = Portal._splitRoomSizes(ids.length);
      let cursor = 0;
      sizes.forEach((size, i) => {
        const chunk = ids.slice(cursor, cursor + size);
        cursor += size;
        this._roomPlan.push({ name: sizes.length > 1 ? family + ' ' + (i + 1) : family, passengers: chunk });
        roomNum++;
      });
    });

    // Solo passengers: group by role, paired into twins (last one a single)
    const roleGroups = {};
    solos.forEach(id => {
      const p = passengers.find(x => x.id === id);
      const role = (p && p.role) || 'Player';
      if (!roleGroups[role]) roleGroups[role] = [];
      roleGroups[role].push(id);
    });

    Object.entries(roleGroups).forEach(([role, ids]) => {
      for (let i = 0; i < ids.length; i += 2) {
        const chunk = ids.slice(i, i + 2);
        this._roomPlan.push({ name: 'Room ' + roomNum, passengers: chunk });
        roomNum++;
      }
    });

    this._saveRoomPlan();
  },

  // Split a group of N people into room sizes using twins (2) and triples (3)
  // only. Maximizes triples, fills the remainder with twins, and never leaves
  // a lone single when a twin pairing is possible.
  _splitRoomSizes(n) {
    if (n <= 0) return [];
    if (n === 1) return [1];
    if (n === 2) return [2];
    const triples = Math.floor(n / 3);
    const rem = n % 3;
    if (rem === 0) return Array(triples).fill(3);
    if (rem === 2) return [...Array(triples).fill(3), 2];
    return [...Array(triples - 1).fill(3), 2, 2]; // rem === 1
  },

  // Admin-only: group passengers into rooms by last name and download Excel/CSV.
  // Rules: 1→single, 2→twin, 3→triple, N even→N/2 twins, N odd (≥5)→1 triple + (N-3)/2 twins.
  async autoAssignByLastName() {
    // Ensure passengers are loaded (admin may click from a fresh nav)
    if (!this._passengers || !this._passengers.length) {
      try { this._passengers = (await DB.getTourPassengers(this.tourId)).filter(p => !p._removed); } catch(e){}
    }
    const passengers = this._passengers || [];
    if (!passengers.length) { alert('No passengers found for this tour.'); return; }

    // Group by normalized last name; keep original casing for display
    const groups = {};
    const displayName = {};
    const noLastName = [];
    passengers.forEach(p => {
      const ln = (p.lastName || '').trim();
      if (!ln) { noLastName.push(p); return; }
      const key = ln.toLowerCase();
      if (!groups[key]) { groups[key] = []; displayName[key] = ln; }
      groups[key].push(p);
    });

    // Split a group of N into room sizes
    const splitSizes = n => {
      if (n <= 3) return [n];
      if (n % 2 === 0) return Array(n / 2).fill(2);
      return [3, ...Array((n - 3) / 2).fill(2)];
    };

    const rooms = [];
    Object.keys(groups).sort().forEach(key => {
      const members = groups[key];
      members.sort((a, b) => {
        const roleRank = r => (r === 'Adult' || r === 'Coach' ? 0 : 1);
        const ra = roleRank(a.role), rb = roleRank(b.role);
        if (ra !== rb) return ra - rb;
        return (a.firstName || '').localeCompare(b.firstName || '');
      });
      const sizes = splitSizes(members.length);
      let cursor = 0;
      sizes.forEach((size, i) => {
        const chunk = members.slice(cursor, cursor + size);
        cursor += size;
        const baseName = displayName[key];
        const roomName = sizes.length > 1 ? `${baseName} ${i + 1}` : baseName;
        rooms.push({ name: roomName, family: baseName, members: chunk });
      });
    });
    noLastName.forEach((p, i) => {
      rooms.push({ name: `Unassigned ${i + 1}`, family: '(no last name)', members: [p] });
    });

    // Persist to room plan too, so the UI reflects it (best-effort save)
    this._roomPlan = rooms.map(r => ({ name: r.name, passengers: r.members.map(m => m.id) }));
    this.tourData.roomPlan = this._roomPlan;
    if (DB._firebaseReady) {
      try { await DB._savePortalRoomPlan(this.tourId, this._roomPlan); }
      catch (e) { console.warn('Room plan save failed (portal is unauthenticated):', e.message); }
    }

    // Build CSV (opens natively in Excel). BOM + CRLF for Excel compatibility.
    const t = this.tourData;
    const esc = v => {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return /[",\n]/.test(s) ? '"' + s + '"' : s;
    };
    const roomTypeLabel = n => n === 1 ? 'Single' : n === 2 ? 'Twin' : n === 3 ? 'Triple' : n === 4 ? 'Quadruple' : (n + '-Person');

    const lines = [];
    lines.push(['ROOM PLAN'].map(esc).join(','));
    lines.push([t.tourName || '', t.destination || '', (t.startDate || '') + ' to ' + (t.endDate || '')].map(esc).join(','));
    lines.push('');
    lines.push(['Room', 'Room Type', 'Guests', 'Family (Last Name)', 'Passenger', 'Role', 'Date of Birth', 'Nationality', 'Passport', 'Dietary', 'Medical'].map(esc).join(','));

    rooms.forEach(room => {
      const size = room.members.length;
      const type = roomTypeLabel(size);
      room.members.forEach((p, i) => {
        lines.push([
          i === 0 ? room.name : '',
          i === 0 ? type : '',
          i === 0 ? size : '',
          i === 0 ? room.family : '',
          (p.firstName || '') + ' ' + (p.lastName || ''),
          p.role || '',
          p.dateOfBirth || '',
          p.nationality || '',
          p.passportNumber || '',
          p.dietary || '',
          p.medical || ''
        ].map(esc).join(','));
      });
    });

    // Summary
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, other: 0 };
    rooms.forEach(r => { const n = r.members.length; if (counts[n] != null) counts[n]++; else counts.other++; });
    lines.push('');
    lines.push('SUMMARY');
    lines.push('Total passengers,' + passengers.length);
    lines.push('Total rooms,' + rooms.length);
    if (counts[1]) lines.push('Single rooms,' + counts[1]);
    if (counts[2]) lines.push('Twin rooms,' + counts[2]);
    if (counts[3]) lines.push('Triple rooms,' + counts[3]);
    if (counts[4]) lines.push('Quadruple rooms,' + counts[4]);
    if (counts.other) lines.push('Other rooms,' + counts.other);

    const csv = '\uFEFF' + lines.join('\r\n');
    const filename = 'RoomPlan_' + (t.tourName || 'Tour').replace(/[^a-zA-Z0-9]/g, '_') + '.csv';
    Portal._triggerDownload(csv, filename, 'text/csv;charset=utf-8');

    // Re-render the section so rooms appear in the UI too
    this.renderRoomPlan();
  },

  // Cross-browser download helper. Forces octet-stream MIME so the browser
  // can't render inline; defers revoke so Safari actually starts the download.
  _triggerDownload(content, filename, mime) {
    console.log('[Portal] _triggerDownload called:', filename, content.length + ' bytes');
    try {
      // Force binary MIME for the blob so Chrome/Safari don't try to display it
      const blob = new Blob([content], { type: 'application/octet-stream' });

      // IE/legacy Edge
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveOrOpenBlob(blob, filename);
        return;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      a.target = '_self';
      a.style.position = 'fixed';
      a.style.left = '-9999px';
      a.style.top = '-9999px';
      document.body.appendChild(a);

      // Dispatch a real MouseEvent — more reliable than .click() on some mobile browsers
      const evt = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
      const dispatched = a.dispatchEvent(evt);
      if (!dispatched) a.click();

      console.log('[Portal] download anchor clicked, dispatched=' + dispatched);

      setTimeout(() => {
        try { a.remove(); } catch(e){}
        try { URL.revokeObjectURL(url); } catch(e){}
      }, 2000);
    } catch (e) {
      console.error('[Portal] Download failed:', e);
      alert('Download failed: ' + (e.message || e) + '\n\nCopy the CSV from the next screen manually.');
      // Fallback: open in new window so user can at least copy/save manually
      try {
        const w = window.open('', '_blank');
        if (w) {
          w.document.write('<pre style="font-family:monospace;white-space:pre-wrap;padding:16px">' +
            String(content).replace(/</g, '&lt;') + '</pre>');
          w.document.title = filename;
        }
      } catch(e2) {}
    }
  },

  async _saveRoomPlan(rerender) {
    if (!this._canEditRoomPlan()) return;
    this.tourData.roomPlan = this._roomPlan;
    Portal._showSaveStatus('saving');
    let saved = false;
    if (DB._firebaseReady) {
      try {
        await DB._savePortalRoomPlan(this.tourId, this._roomPlan);
        saved = true;
      } catch (e) {
        console.warn('Save room plan failed:', e.message);
      }
    }
    Portal._showSaveStatus(saved ? 'saved' : 'error');
    if (rerender !== false) this.renderRoomPlan();
  },

  _showSaveStatus(state) {
    let el = document.getElementById('rp-save-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rp-save-status';
      el.style.cssText = 'position:fixed;top:70px;right:16px;padding:0.45rem 0.85rem;border-radius:8px;font-size:0.82rem;font-weight:600;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,0.15);transition:opacity 0.25s';
      document.body.appendChild(el);
    }
    if (state === 'saving') {
      el.textContent = 'Saving…';
      el.style.background = '#fff3cd';
      el.style.color = '#856404';
      el.style.opacity = '1';
    } else if (state === 'saved') {
      el.textContent = '✓ Saved';
      el.style.background = '#d4edda';
      el.style.color = '#155724';
      el.style.opacity = '1';
      setTimeout(() => { if (el) el.style.opacity = '0'; }, 1500);
    } else {
      el.textContent = '⚠ Save failed — refresh & retry';
      el.style.background = '#f8d7da';
      el.style.color = '#721c24';
      el.style.opacity = '1';
      setTimeout(() => { if (el) el.style.opacity = '0'; }, 4000);
    }
  },

  downloadRoomPlan() {
    const t = this.tourData;
    const passengers = this._passengers;
    const rooms = this._roomPlan;

    // Build HTML document for printing/saving
    let html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
      <title>Room Plan - ${Portal._escapeHtml(t.tourName || 'Tour')}</title>
      <style>
        body{font-family:'Segoe UI',Arial,sans-serif;margin:2rem;color:#333;font-size:14px}
        h1{color:#111111;border-bottom:3px solid #ffb400;padding-bottom:0.5rem;margin-bottom:0.3rem;font-size:1.5rem}
        .subtitle{color:#888;margin-bottom:1.5rem;font-size:0.9rem}
        .room{border:1px solid #ddd;border-radius:8px;margin-bottom:1rem;overflow:hidden;page-break-inside:avoid}
        .room-header{background:#111111;color:white;padding:0.6rem 1rem;font-weight:600;display:flex;justify-content:space-between}
        .room-body{padding:0.8rem 1rem}
        .guest{display:flex;align-items:center;gap:0.8rem;padding:0.4rem 0;border-bottom:1px solid #f0f0f0}
        .guest:last-child{border-bottom:none}
        .guest-name{font-weight:600;min-width:180px}
        .guest-detail{color:#888;font-size:0.85rem}
        .tag{display:inline-block;padding:0.1rem 0.5rem;border-radius:10px;font-size:0.75rem;font-weight:600}
        .tag-player{background:#e8f5e9;color:#2e7d32}
        .tag-sibling{background:#e3f2fd;color:#1565c0}
        .tag-adult{background:#fce4ec;color:#c62828}
        .tag-coach{background:#f3e5f5;color:#6a1b9a}
        .summary{margin-top:2rem;background:#f8f9fa;border-radius:8px;padding:1rem;font-size:0.9rem}
        .summary td{padding:0.3rem 1rem 0.3rem 0}
        @media print{body{margin:1rem}.room{break-inside:avoid}}
      </style></head><body>
      <h1>Room Plan</h1>
      <div class="subtitle">${Portal._escapeHtml(t.tourName||'')} &mdash; ${Portal._escapeHtml(t.destination||'')} &mdash; ${Portal._fmtDate(t.startDate)} to ${Portal._fmtDate(t.endDate)}</div>`;

    rooms.forEach(room => {
      const roomPax = (room.passengers || []).map(id => passengers.find(p => p.id === id)).filter(Boolean);
      html += `<div class="room">
        <div class="room-header"><span>${Portal._escapeHtml(room.name || 'Room')} <span style="opacity:0.7;font-weight:400;font-size:0.85em">&mdash; ${Portal._roomTypeLabel(roomPax.length)}</span></span><span>${roomPax.length} guest${roomPax.length!==1?'s':''}</span></div>
        <div class="room-body">`;
      if (roomPax.length) {
        roomPax.forEach(p => {
          html += `<div class="guest">
            <span class="guest-name">${Portal._escapeHtml((p.firstName||'')+' '+(p.lastName||''))}</span>
            <span class="tag tag-${(p.role||'player').toLowerCase()}">${Portal._escapeHtml(p.role||'Player')}</span>
            ${p.family ? '<span class="guest-detail">'+Portal._escapeHtml(p.family)+'</span>' : ''}
            ${p.dietary ? '<span class="guest-detail">Diet: '+Portal._escapeHtml(p.dietary)+'</span>' : ''}
            ${p.medical ? '<span class="guest-detail">Medical: Yes</span>' : ''}
          </div>`;
        });
      } else {
        html += '<div style="color:#aaa;padding:0.5rem 0">Empty room</div>';
      }
      html += `</div></div>`;
    });

    // Summary
    const assigned = new Set();
    rooms.forEach(r => (r.passengers||[]).forEach(id => assigned.add(id)));
    const unassigned = passengers.filter(p => !assigned.has(p.id));
    const players = passengers.filter(p => (p.role||'Player')==='Player').length;
    const siblings = passengers.filter(p => p.role==='Sibling').length;
    const adults = passengers.filter(p => p.role==='Adult').length;
    const coaches = passengers.filter(p => p.role==='Coach').length;

    const singles = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 1).length;
    const twins = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 2).length;
    const triples = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 3).length;
    const quads = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length >= 4).length;

    html += `<div class="summary"><table>
      <tr><td><strong>Total Passengers:</strong></td><td>${passengers.length}</td></tr>
      <tr><td><strong>Players:</strong></td><td>${players}</td></tr>
      <tr><td><strong>Siblings:</strong></td><td>${siblings}</td></tr>
      <tr><td><strong>Adults:</strong></td><td>${adults}</td></tr>
      <tr><td><strong>Coaches:</strong></td><td>${coaches}</td></tr>
      <tr><td><strong>Total Rooms:</strong></td><td>${rooms.length}</td></tr>
      ${singles ? '<tr><td><strong>Single Rooms:</strong></td><td>' + singles + '</td></tr>' : ''}
      ${twins ? '<tr><td><strong>Twin Rooms:</strong></td><td>' + twins + '</td></tr>' : ''}
      ${triples ? '<tr><td><strong>Triple Rooms:</strong></td><td>' + triples + '</td></tr>' : ''}
      ${quads ? '<tr><td><strong>Quadruple Rooms:</strong></td><td>' + quads + '</td></tr>' : ''}
      <tr><td><strong>Assigned:</strong></td><td>${assigned.size}</td></tr>
      ${unassigned.length ? '<tr><td><strong>Unassigned:</strong></td><td style="color:red">' + unassigned.length + ' (' + unassigned.map(p=>(p.firstName||'')+' '+(p.lastName||'')).join(', ') + ')</td></tr>' : ''}
    </table></div>
    <div style="margin-top:2rem;text-align:center;color:#aaa;font-size:0.8rem">
      Generated by Odisea Tours &mdash; ${new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}
    </div></body></html>`;

    // Open as printable page
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    setTimeout(() => w.print(), 500);
  },

  downloadRoomPlanExcel() {
    const t = this.tourData;
    const passengers = this._passengers;
    const rooms = this._roomPlan;
    const assigned = new Set();
    rooms.forEach(r => (r.passengers || []).forEach(id => assigned.add(id)));
    const unassigned = passengers.filter(p => !assigned.has(p.id));

    const esc = v => {
      const s = String(v || '').replace(/"/g, '""');
      return s.includes(',') || s.includes('"') || s.includes('\n') ? '"' + s + '"' : s;
    };

    const lines = [];
    // Header
    lines.push(['Room', 'Room Type', 'Guest Name', 'Role', 'Family', 'Nationality', 'Date of Birth', 'Dietary', 'Medical', 'Passport'].map(esc).join(','));

    // Room rows
    rooms.forEach(room => {
      const roomPax = (room.passengers || []).map(id => passengers.find(p => p.id === id)).filter(Boolean);
      const roomType = Portal._roomTypeLabel(roomPax.length);
      if (roomPax.length) {
        roomPax.forEach((p, i) => {
          lines.push([
            room.name || 'Room',
            i === 0 ? roomType : '',
            (p.firstName || '') + ' ' + (p.lastName || ''),
            p.role || '', p.family || '', p.nationality || '',
            p.dateOfBirth || '', p.dietary || '', p.medical || '',
            p.passportNumber || ''
          ].map(esc).join(','));
        });
      } else {
        lines.push([room.name || 'Room', 'Empty', '(empty)', '', '', '', '', '', '', ''].map(esc).join(','));
      }
    });

    // Unassigned
    if (unassigned.length) {
      lines.push('');
      lines.push('UNASSIGNED');
      unassigned.forEach(p => {
        lines.push([
          '', '',
          (p.firstName || '') + ' ' + (p.lastName || ''),
          p.role || '', p.family || '', p.nationality || '',
          p.dateOfBirth || '', p.dietary || '', p.medical || '',
          p.passportNumber || ''
        ].map(esc).join(','));
      });
    }

    // Summary with room type breakdown
    const csvSingles = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 1).length;
    const csvTwins = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 2).length;
    const csvTriples = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length === 3).length;
    const csvQuads = rooms.filter(r => (r.passengers||[]).filter(id => passengers.find(p => p.id === id)).length >= 4).length;

    lines.push('');
    lines.push('SUMMARY');
    lines.push('Total Passengers,' + passengers.length);
    lines.push('Total Rooms,' + rooms.length);
    if (csvSingles) lines.push('Single Rooms,' + csvSingles);
    if (csvTwins) lines.push('Twin Rooms,' + csvTwins);
    if (csvTriples) lines.push('Triple Rooms,' + csvTriples);
    if (csvQuads) lines.push('Quadruple Rooms,' + csvQuads);
    lines.push('Assigned,' + assigned.size);
    lines.push('Unassigned,' + unassigned.length);

    // BOM + CSV content — BOM ensures Excel reads UTF-8 correctly
    const csv = '\uFEFF' + lines.join('\r\n');
    const filename = 'Room_Plan_' + (t.tourName || 'Tour').replace(/[^a-zA-Z0-9]/g, '_') + '.csv';
    Portal._triggerDownload(csv, filename, 'text/csv;charset=utf-8');
  },

  async renderMessages() {
    const container = document.getElementById('section-messages');
    const isFamily = this._portalMode === 'family' && this._familyId;

    if (isFamily) {
      // Two-tab UI: Announcements (read-only) + Private Chat (2-way)
      container.innerHTML = `
        <div class="section-header">
          <h2>${Portal._t('messages')}</h2>
          <p>${Portal._t('familyMessagesDesc')}</p>
        </div>
        <div class="msg-tabs">
          <button class="msg-tab${this._messageTab === 'private' ? ' active' : ''}" onclick="Portal.switchMessageTab('private')">${Portal._t('privateChat')}</button>
          <button class="msg-tab${this._messageTab === 'announcements' ? ' active' : ''}" onclick="Portal.switchMessageTab('announcements')">${Portal._t('announcements')}</button>
        </div>
        <div class="chat-container">
          <div class="chat-messages" id="chat-messages">
            <div style="text-align:center;padding:2rem"><div class="spinner"></div></div>
          </div>
          ${this._messageTab === 'private' ? `
          <form class="chat-input" onsubmit="Portal.sendMessage(event)">
            <input type="text" id="chat-input" placeholder="${Portal._t('typeMessage')}" autocomplete="off">
            <button type="submit" class="chat-send-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>` : `
          <div style="padding:0.8rem 1rem;border-top:1px solid var(--gray-100);text-align:center;color:var(--gray-400);font-size:0.82rem">${Portal._t('announcementsReadOnly')}</div>`}
        </div>`;
    } else {
      // Tour mode: single chat (original)
      container.innerHTML = `
        <div class="section-header">
          <h2>${Portal._t('messages')}</h2>
          <p>${Portal._t('clubMessagesDesc')}</p>
        </div>
        <div class="chat-container">
          <div class="chat-messages" id="chat-messages">
            <div style="text-align:center;padding:2rem"><div class="spinner"></div></div>
          </div>
          <form class="chat-input" onsubmit="Portal.sendMessage(event)">
            <input type="text" id="chat-input" placeholder="${Portal._t('typeMessage')}" autocomplete="off">
            <button type="submit" class="chat-send-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>`;
    }

    this.listenToMessages();
  },

  switchMessageTab(tab) {
    this._messageTab = tab;
    this.renderMessages();
  },

  _renderFilteredMessages(messages) {
    const messagesEl = document.getElementById('chat-messages');
    if (!messagesEl) return;
    const isFamily = this._portalMode === 'family' && this._familyId;

    let filtered;
    if (!isFamily) {
      filtered = messages;
    } else if (this._messageTab === 'announcements') {
      filtered = messages.filter(m => !m.type || m.type === 'group');
    } else {
      filtered = messages.filter(m => m.type === 'family' && String(m.familyId) === String(this._familyId));
    }

    if (!filtered.length) {
      messagesEl.innerHTML = `<div class="empty-state"><p>${Portal._t('noMessages')}</p></div>`;
      return;
    }

    messagesEl.innerHTML = filtered.map(m => `
      <div class="chat-bubble ${m.sender === 'admin' ? 'admin' : 'client'}">
        ${(m.type === 'group' || !m.type) && isFamily ? '<div class="msg-badge-announce">' + Portal._t('announcement') + '</div>' : ''}
        <div>${Portal._escapeHtml(m.text || '')}</div>
        <div class="bubble-meta">${m.sender === 'admin' ? 'Odisea Tours' : (m.senderName || 'You')} \u2022 ${Portal._fmtTime(m.timestamp)}</div>
      </div>
    `).join('');

    messagesEl.scrollTop = messagesEl.scrollHeight;
  },

  listenToMessages() {
    if (this._messageListener) this._messageListener();
    const messagesEl = document.getElementById('chat-messages');
    if (!messagesEl) return;

    const isFamily = this._portalMode === 'family' && this._familyId;

    if (isFamily) {
      this._messageListener = DB.listenToFamilyMessages(this.tourId, this._familyId, (filtered, all) => {
        this._allMessages = all;
        this._renderFilteredMessages(filtered);
      });
    } else {
      // Organiser code: Odisea's announcements and its own thread with us.
      this._messageListener = DB.listenToClubMessages(this.tourId, messages => {
        this._allMessages = messages;
        this._renderFilteredMessages(messages);
      });
    }
  },

  async sendMessage(event) {
    event.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    if (text.length > 2000) { this._showToast('Please keep messages under 2,000 characters.'); return; }
    const isFamily = this._portalMode === 'family' && this._familyId;
    const msg = {
      text: text,
      sender: 'client',
      senderName: isFamily ? (this._familyData ? this._familyData.name : 'Family') : (this.tourData.groupName || 'Client'),
      // Organiser messages get their own type so they never show up to the
      // families as an "announcement".
      type: isFamily ? 'family' : 'club'
    };
    if (isFamily) msg.familyId = String(this._familyId);

    const btn = document.querySelector('.chat-send-btn');
    input.disabled = true; if (btn) btn.disabled = true;
    const saved = await DB.sendTourMessage(this.tourId, msg);
    input.disabled = false; if (btn) btn.disabled = false;
    if (!saved) {
      // Keep what they typed: losing a message silently is worse than no portal.
      input.value = text;
      this._showToast(Portal._t('msgSendFailed'));
      return;
    }
    input.value = '';
    input.focus();
    DB.notifyPortalMessage({
      tourId: this.tourId, tourName: this.tourData.tourName || '',
      from: msg.senderName, kind: isFamily ? 'family' : 'club', text: text
    });
  },

  // ── Forms & Consent ──
  async renderForms() {
    const container = document.getElementById('section-forms');
    const t = this.tourData;
    if (!t) return;

    const isFamily = Portal._portalMode === 'family' && !!this._familyId;
    const requiredForms = this._formsToShow(t, isFamily);
    const allRequired = t.requiredForms || ['terms', 'medical', 'photo'];

    // Adults-only parties (e.g. a coach travelling alone) sign the waiver for themselves.
    this._familyAdultsOnly = false;
    if (isFamily) {
      try {
        const mine = await DB.getFamilyPassengers(this.tourId, this._familyId);
        this._familyAdultsOnly = mine.length > 0 && !mine.some(p => ['player', 'student', 'sibling'].includes(String(p.role || '').toLowerCase()));
      } catch (e) {}
    }
    const [allSigs, minors] = await Promise.all([
      isFamily ? DB.getFamilySignatureDocs(this.tourId, this._familyId, sessionStorage.getItem('portal_code'))
               : DB.getTourSignatures(this.tourId),
      isFamily && allRequired.includes('waiver') ? this._familyMinors() : Promise.resolve([])
    ]);
    if (isFamily) await DB.migrateFamilySignatures(this.tourId, allSigs, this._familyId, sessionStorage.getItem('portal_code'));
    const mySignatures = this._mySignatures(allSigs);
    this._waiverMinors = minors;

    const formDefs = Portal.FORM_DEFS;
    const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    container.innerHTML = `
      <div class="section-header">
        <h2>${Portal._t('formsTitle')}</h2>
        <p>${Portal._t('formsIntro')}${t.portalDataDeadline ? ` ${Portal._t('formsBefore')} <strong>${Portal._fmtDate(t.portalDataDeadline)}</strong>` : ''}</p>
        ${Portal._lang === 'es' ? `<p style="font-size:0.8rem;color:var(--gray-400);margin-top:0.3rem">${Portal._t('legalEnglishNote')}</p>` : ''}
      </div>
      ${!isFamily && allRequired.includes('waiver') && (t.individualClients || []).length ? `
        <div style="background:var(--gray-50);border-radius:var(--radius-lg);padding:1rem;margin-bottom:1rem;font-size:0.86rem;color:var(--gray-500)">
          <strong style="color:var(--navy)">Participation waiver</strong> &middot; each family signs it in their own family portal, for every minor travelling with them.
        </div>` : ''}
      ${requiredForms.map(formId => {
        const def = formDefs[formId] || { title: formId, desc: '' };
        const descText = def.descFamily && isFamily ? def.descFamily : (def.descTour || def.desc || '');
        const signed = mySignatures[formId];
        const isWaiver = formId === 'waiver';
        if (DB.OPTIONAL_FORMS.includes(formId)) return Portal._optionalFormCard(formId, def, signed, esc);
        return `
          <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-bottom:1rem;box-shadow:var(--shadow);border-left:4px solid ${signed ? 'var(--green)' : 'var(--amber)'}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;gap:0.5rem">
              <h3 style="font-size:1rem;color:var(--navy)">${def.title}</h3>
              ${signed ? `<span style="background:var(--green);color:white;padding:0.2rem 0.8rem;border-radius:12px;font-size:0.78rem;font-weight:600">${Portal._t('signed')}</span>` : `<span style="background:var(--amber);color:white;padding:0.2rem 0.8rem;border-radius:12px;font-size:0.78rem;font-weight:600">${Portal._t('pending')}</span>`}
            </div>
            ${isWaiver ? `
              <div id="form-text-${formId}" style="font-size:0.84rem;color:var(--gray-500);line-height:1.5;max-height:${signed ? '9rem' : '22rem'};overflow:auto;border:1px solid var(--gray-100);border-radius:var(--radius);padding:0.8rem;margin-bottom:0.8rem">${def.body(t)}</div>
              ${signed ? '' : `
              <div style="margin-bottom:0.8rem;font-size:0.86rem">
                <strong style="color:var(--navy)">${Portal._t('waiverMinors')}</strong>
                ${minors.length
                  ? `<ul style="margin:0.3rem 0 0 1.1rem">${minors.map(m => `<li>${esc(m)}</li>`).join('')}</ul>`
                  : (Portal._familyAdultsOnly ? `<p style="margin-top:0.3rem;color:var(--gray-500)">No minors in your party: you sign for yourself.</p>` : `<p style="color:var(--red);margin-top:0.3rem">${Portal._t('waiverNoMinors')}</p>`)}
              </div>`}
            ` : `<p id="form-text-${formId}" style="font-size:0.88rem;color:var(--gray-500);margin-bottom:1rem">${descText}</p>`}
            ${signed ? `
              <div style="background:var(--gray-50);padding:0.8rem;border-radius:var(--radius)">
                <p style="font-size:0.82rem;color:var(--gray-400)">${signed.signerName ? Portal._t('signedBy') + ' <strong>' + esc(signed.signerName) + '</strong>' : Portal._t('signed')} ${Portal._t('signedOn')} ${Portal._fmtDate(signed.date)}</p>
                ${signed.minors && signed.minors.length ? `<p style="font-size:0.82rem;color:var(--gray-400)">${Portal._t('formFor')}: ${signed.minors.map(esc).join(', ')}</p>` : ''}
                <img src="${signed.signature}" style="max-width:200px;max-height:60px;border:1px solid var(--gray-200);border-radius:var(--radius);margin-top:0.3rem" alt="Signature">
              </div>
            ` : `
              <label style="display:flex;align-items:flex-start;gap:0.5rem;margin-bottom:0.8rem;font-size:0.88rem;cursor:pointer">
                <input type="checkbox" id="consent-check-${formId}" style="margin-top:0.2rem;width:20px;height:20px;flex-shrink:0"> ${isWaiver ? (Portal._familyAdultsOnly ? 'I have read and agree to this waiver for myself.' : Portal._t('waiverAgree')) : Portal._t('agree')}
              </label>
              <div style="margin-bottom:0.8rem">
                <label style="font-size:0.82rem;font-weight:600;color:var(--gray-500);display:block;margin-bottom:0.3rem">${Portal._t('signerName')}</label>
                <input id="consent-name-${formId}" type="text" autocomplete="name" placeholder="${Portal._t('signerPlaceholder')}" style="width:100%;max-width:300px;padding:0.5rem 0.6rem;border:1.5px solid var(--gray-200);border-radius:var(--radius);font-size:0.9rem">
              </div>
              <div style="margin-bottom:0.5rem">
                <label style="font-size:0.82rem;font-weight:600;color:var(--gray-500);display:block;margin-bottom:0.3rem">${Portal._t('signBelow')}</label>
                <canvas id="sig-canvas-${formId}" width="300" height="100" style="border:1.5px solid var(--gray-200);border-radius:var(--radius);cursor:crosshair;touch-action:none;background:white;max-width:100%"></canvas>
                <div style="display:flex;gap:0.5rem;margin-top:0.3rem">
                  <button class="btn-outline btn-sm" onclick="Portal.clearSignature('${formId}')">${Portal._t('clear')}</button>
                  <button class="btn-primary btn-sm" onclick="Portal.submitConsent('${formId}')">${Portal._t('submit')}</button>
                </div>
              </div>
            `}
          </div>`;
      }).join('')}`;

    // Initialize signature canvases
    setTimeout(() => {
      requiredForms.forEach(formId => {
        if (!mySignatures[formId]) Portal._initSignatureCanvas(formId);
      });
    }, 100);
  },

  // The waiver is signed per family (a parent for their own minors), so the
  // group / organiser code never has to sign it.
  _requiredFormsFor(t, isFamily) {
    const hasFamilies = !!(t && t.individualClients && t.individualClients.length);
    const forms = DB.requiredFormIds(t);
    // The waiver includes the medical declaration, so families with a waiver
    // sign one form instead of two.
    const waiverCoversMedical = isFamily && forms.includes('waiver');
    return forms.filter(f => !(f === 'waiver' && !isFamily && hasFamilies))
                .filter(f => !(f === 'medical' && waiverCoversMedical));
  },

  // Every form shown, required first, then the optional ones (photo consent).
  _formsToShow(t, isFamily) {
    const all = (t && t.requiredForms) || ['terms', 'medical', 'photo'];
    return this._requiredFormsFor(t, isFamily).concat(all.filter(f => DB.OPTIONAL_FORMS.includes(f)));
  },

  // Bumped whenever a form's wording changes; saved with each signature together
  // with the exact text, so we can always show what a family agreed to.
  FORM_VERSIONS: { terms: '2026-11-09', medical: '2026-11-09', photo: '2026-11-09', waiver: '2026-11-09' },

  // This session's signatures: the family doc in family mode (plus anything the
  // family signed under its code before per-family docs), else the code doc.
  _mySignatures(allSigs) {
    const code = sessionStorage.getItem('portal_code') || 'client';
    if (this._portalMode === 'family' && this._familyId) return DB.familySignatures(allSigs, this._familyId, code);
    return allSigs[DB.consentDocId(code)] || {};
  },

  // Names of this family's travelers under 18 (by date of birth), or players
  // and siblings when no date of birth was given.
  async _familyMinors() {
    try {
      const snap = await DB.firestore.collection('tours').doc(this.tourId).collection('passengers')
        .where('familyId', '==', this._familyId).get();
      const start = this.tourData && this.tourData.startDate ? Portal._day(this.tourData.startDate) : new Date();
      const out = [];
      snap.forEach(d => {
        const p = d.data() || {};
        if (p._removed) return;
        const role = String(p.role || '').toLowerCase();
        let minor = role === 'player' || role === 'student' || role === 'sibling';
        if (p.dateOfBirth || p.dob) {
          const dob = Portal._day(p.dateOfBirth || p.dob);
          if (!isNaN(dob)) {
            const age = start.getFullYear() - dob.getFullYear() - ((start.getMonth() < dob.getMonth() || (start.getMonth() === dob.getMonth() && start.getDate() < dob.getDate())) ? 1 : 0);
            minor = age < 18;
          }
        }
        if (minor) out.push(((p.firstName || '') + ' ' + (p.lastName || '')).trim());
      });
      return out.filter(Boolean);
    } catch (e) {
      return [];
    }
  },

  FORM_DEFS: {
    terms: { title: 'Terms & Conditions', desc: 'I accept the tour terms and conditions, including <a href="#" onclick="event.preventDefault();Portal.showSection(\'terms\')" style="color:var(--navy);font-weight:600;text-decoration:underline">cancellation policy</a> and <a href="#" onclick="event.preventDefault();Portal.showSection(\'terms\')" style="color:var(--navy);font-weight:600;text-decoration:underline">travel insurance recommendation</a>.' },
    medical: { title: 'Medical Declaration', descTour: 'I acknowledge that each family/traveler is solely responsible for disclosing any medical conditions in their passenger registration forms and for confirming that all members of their party are fit to travel. Odisea Tours and the group organizer accept no liability for undisclosed medical conditions.', descFamily: 'I confirm that all medical conditions have been disclosed in the passenger registration forms and that all travelers in my party are fit to travel.' },
    photo: { title: 'Photo Consent', desc: 'Odisea Tours may take photos and videos during the tour. May we use photos and videos in which members of my party appear, including minors, on our website and social media? This is optional and does not affect your place on the trip. You can change your answer at any time.' },
    // DRAFT wording - to be reviewed by Odisea's insurer / lawyer before use.
    waiver: {
      title: 'Participation Waiver & Parental Consent',
      body: t => {
        // Version 2026-11-09: includes the medical declaration; insurance recommended, not required.
        const club = t.groupName || t.organization || t.clientName || 'the club';
        return `
          <p><strong>Tour:</strong> ${t.tourName || ''}${t.startDate ? ' &middot; ' + Portal._fmtDate(t.startDate) + ' to ' + Portal._fmtDate(t.endDate) : ''}. Organised by ${club} with Odisea Tours (Ground Agents Solutions SL) as tour operator in Spain.</p>
          <p style="margin-top:0.5rem"><strong>1. Participation.</strong> I give permission for the minors listed below to take part in all tour activities, including football training sessions, matches and tournaments with professional clubs and local teams, stadium tours, sightseeing and coach travel.</p>
          <p style="margin-top:0.5rem"><strong>2. Risks and medical declaration.</strong> I understand that football and travel involve risks, including injury, and I accept these risks for myself and on behalf of the minors. I confirm that every traveler in my party is fit to travel and to take part, and that all medical conditions, allergies and medication have been declared in their traveler registration. Odisea Tours and the club are not responsible for conditions that were not declared.</p>
          <p style="margin-top:0.5rem"><strong>3. Emergency medical treatment.</strong> If I cannot be reached, I authorise the tour staff and the club's staff to obtain emergency medical care, treatment or hospitalisation that a doctor considers necessary, and I accept responsibility for its cost where not covered by insurance.</p>
          <p style="margin-top:0.5rem"><strong>4. Supervision and conduct.</strong> The minors will follow the instructions of their coaches, the club's staff and the tour directors. Minors may not leave the group without an authorised adult. Serious misconduct may lead to removal from activities at the family's cost.</p>
          <p style="margin-top:0.5rem"><strong>5. Insurance.</strong> I understand that Odisea Tours strongly recommends that every traveler holds travel and medical insurance for the whole trip, including cancellation, medical care and repatriation, and that any cost not covered by insurance is my responsibility.</p>
          <p style="margin-top:0.5rem"><strong>6. Release.</strong> To the extent permitted by law, I release Odisea Tours, its staff and partner clubs from liability for injury, loss or damage arising from ordinary participation in the activities, except where caused by their negligence or wilful misconduct.</p>
          <p style="margin-top:0.5rem"><strong>7. Programme changes.</strong> Activities, training sessions, matches, stadium tours, visits and tickets are subject to availability. If any of them is not available at the time of booking, or is cancelled or rescheduled by the provider (clubs, LaLiga, venues or local authorities), Odisea Tours will replace it with an activity of the same or higher quality. These substitutions are part of the service and do not give rise to any refund or compensation.</p>
          <p style="margin-top:0.5rem">This waiver is governed by Spanish law.</p>`;
      }
    }
  },

  // Photo consent: a free Yes / No choice, saved with name, date and version.
  // Changing it later is allowed and simply records the new choice.
  _optionalFormCard(formId, def, rec, esc) {
    const choice = rec ? rec.choice || (rec.agreed ? 'yes' : '') : '';
    const desc = def.descFamily && Portal._portalMode === 'family' ? def.descFamily : (def.descTour || def.desc || '');
    return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-bottom:1rem;box-shadow:var(--shadow);border-left:4px solid var(--gray-200)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;gap:0.5rem">
          <h3 style="font-size:1rem;color:var(--navy)">${def.title}</h3>
          <span style="background:var(--gray-100);color:var(--gray-500);padding:0.2rem 0.8rem;border-radius:12px;font-size:0.78rem;font-weight:600">Optional</span>
        </div>
        <p id="form-text-${formId}" style="font-size:0.88rem;color:var(--gray-500);margin-bottom:0.8rem">${desc}</p>
        ${choice ? `<p style="font-size:0.84rem;margin-bottom:0.6rem">Your answer: <strong>${choice === 'yes' ? 'Yes, I consent' : 'No, I do not consent'}</strong>${rec.signerName ? ' (' + esc(rec.signerName) + ', ' + Portal._fmtDate(rec.date) + ')' : ''}. You can change it below.</p>` : ''}
        <input id="consent-name-${formId}" type="text" autocomplete="name" placeholder="${Portal._t('signerPlaceholder')}" value="${esc(rec && rec.signerName || '')}" style="width:100%;max-width:300px;padding:0.5rem 0.6rem;border:1.5px solid var(--gray-200);border-radius:var(--radius);font-size:0.9rem;margin-bottom:0.6rem">
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          <button class="${choice === 'yes' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="Portal.submitOptionalForm('${formId}','yes')">Yes, I consent</button>
          <button class="${choice === 'no' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="Portal.submitOptionalForm('${formId}','no')">No, I do not consent</button>
        </div>
      </div>`;
  },

  async submitOptionalForm(formId, choice) {
    const nameInput = document.getElementById('consent-name-' + formId);
    const signerName = nameInput ? nameInput.value.trim() : '';
    if (signerName.split(/\s+/).filter(Boolean).length < 2) { this._showToast(Portal._t('typeFullName')); return; }
    const textEl = document.getElementById('form-text-' + formId);
    const record = { choice, agreed: choice === 'yes', signerName, date: new Date().toISOString(),
                     version: Portal.FORM_VERSIONS[formId] || '', text: textEl ? textEl.innerText.trim().slice(0, 2000) : '' };
    const sessionCode = sessionStorage.getItem('portal_code') || 'client';
    const isFamily = this._portalMode === 'family' && this._familyId;
    const docId = isFamily ? DB.consentDocId(null, this._familyId) : DB.consentDocId(sessionCode);
    if (isFamily) record.familyId = String(this._familyId);
    try {
      await DB.saveSignature(this.tourId, docId, formId, record);
      this._showToast('Saved, thank you');
      this.renderForms();
    } catch (e) {
      this._showToast(Portal._t('saveConsentFailed'));
    }
  },

  _signatureCanvases: {},

  _initSignatureCanvas(formId) {
    const canvas = document.getElementById('sig-canvas-' + formId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let drawing = false;

    // The canvas is drawn at 300x100 but CSS can shrink it on a narrow phone,
    // so scale finger positions to canvas pixels or the line lands off the finger.
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: (clientX - rect.left) * (canvas.width / rect.width), y: (clientY - rect.top) * (canvas.height / rect.height) };
    };

    const start = (e) => { e.preventDefault(); drawing = true; const pos = getPos(e); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); };
    const move = (e) => { if (!drawing) return; e.preventDefault(); const pos = getPos(e); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.strokeStyle = '#111'; ctx.lineTo(pos.x, pos.y); ctx.stroke(); };
    const end = () => { drawing = false; };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', start);
    canvas.addEventListener('touchmove', move);
    canvas.addEventListener('touchend', end);

    this._signatureCanvases[formId] = canvas;
  },

  clearSignature(formId) {
    const canvas = document.getElementById('sig-canvas-' + formId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  },

  async submitConsent(formId) {
    const checkbox = document.getElementById('consent-check-' + formId);
    if (!checkbox || !checkbox.checked) { this._showToast(Portal._t('checkBoxFirst')); return; }

    const canvas = document.getElementById('sig-canvas-' + formId);
    if (!canvas) return;

    // Check if canvas has any content
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const hasContent = imageData.data.some((val, i) => i % 4 === 3 && val > 0);
    if (!hasContent) { this._showToast(Portal._t('signFirst')); return; }

    const nameInput = document.getElementById('consent-name-' + formId);
    const signerName = nameInput ? nameInput.value.trim() : '';
    if (signerName.split(/\s+/).filter(Boolean).length < 2) { this._showToast(Portal._t('typeFullName')); return; }

    const record = {
      signature: canvas.toDataURL('image/png'),
      date: new Date().toISOString(),
      agreed: true,
      signerName
    };
    if (formId === 'waiver') {
      const minors = this._waiverMinors || [];
      if (!minors.length && !this._familyAdultsOnly) { this._showToast(Portal._t('waiverNoMinors')); return; }
      record.minors = minors;
    }
    // What exactly was agreed: version stamp plus the text on screen.
    record.version = Portal.FORM_VERSIONS[formId] || '';
    const textEl = document.getElementById('form-text-' + formId);
    if (textEl) record.text = textEl.innerText.trim().slice(0, 9000);

    const sessionCode = sessionStorage.getItem('portal_code') || 'client';
    const isFamily = this._portalMode === 'family' && this._familyId;
    const docId = isFamily ? DB.consentDocId(null, this._familyId) : DB.consentDocId(sessionCode);
    if (isFamily) record.familyId = String(this._familyId);

    try {
      await DB.saveSignature(this.tourId, docId, formId, record);
      this.renderForms();
    } catch (e) {
      this._showToast(Portal._t('saveConsentFailed'));
    }
  },

  // ── Feedback Survey ──
  async renderFeedback() {
    const container = document.getElementById('section-feedback');
    const t = this.tourData;
    if (!t) return;

    // Check if tour has ended
    const tourEnd = Portal._day(t.endDate);
    const now = new Date();
    if (now < tourEnd) {
      container.innerHTML = `
        <div class="section-header"><h2>Feedback</h2><p>Share your experience</p></div>
        <div class="empty-state"><p>Feedback will be available after the tour ends on ${Portal._fmtDate(t.endDate)}.</p></div>`;
      return;
    }

    // Check if already submitted
    const sessionCode = sessionStorage.getItem('portal_code') || 'client';
    let existingFeedback = null;
    try {
      const fbDoc = await DB.firestore.collection('tours').doc(this.tourId).collection('feedback').doc(sessionCode).get();
      if (fbDoc.exists) existingFeedback = fbDoc.data();
    } catch (e) {}

    if (existingFeedback) {
      container.innerHTML = `
        <div class="section-header"><h2>Feedback</h2><p>Thank you for your feedback!</p></div>
        <div style="background:white;border-radius:var(--radius-lg);padding:1.5rem;box-shadow:var(--shadow)">
          <div style="text-align:center;margin-bottom:1rem">
            <div style="font-size:2rem;color:var(--amber)">${'\u2605'.repeat(existingFeedback.overall)}${'\u2606'.repeat(5 - existingFeedback.overall)}</div>
            <p style="font-weight:600;margin-top:0.3rem">Overall Rating: ${existingFeedback.overall}/5</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;margin-bottom:1rem">
            <div style="text-align:center"><div style="font-size:0.82rem;color:var(--gray-400)">Accommodation</div><div style="color:var(--amber)">${'\u2605'.repeat(existingFeedback.accommodation||0)}</div></div>
            <div style="text-align:center"><div style="font-size:0.82rem;color:var(--gray-400)">Activities</div><div style="color:var(--amber)">${'\u2605'.repeat(existingFeedback.activities||0)}</div></div>
            <div style="text-align:center"><div style="font-size:0.82rem;color:var(--gray-400)">Guide</div><div style="color:var(--amber)">${'\u2605'.repeat(existingFeedback.guide||0)}</div></div>
          </div>
          ${existingFeedback.comments ? `<div style="background:var(--gray-50);padding:0.8rem;border-radius:var(--radius);font-size:0.88rem">"${Portal._escapeHtml(existingFeedback.comments)}"</div>` : ''}
          <p style="font-size:0.78rem;color:var(--gray-400);margin-top:0.8rem;text-align:center">Submitted ${Portal._fmtDate(existingFeedback.submittedAt)}</p>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="section-header"><h2>Feedback</h2><p>Tell us about your experience</p></div>
      <div style="background:white;border-radius:var(--radius-lg);padding:1.5rem;box-shadow:var(--shadow)">
        <form onsubmit="Portal.submitFeedback(event)">
          ${['overall', 'accommodation', 'activities', 'guide'].map(cat => `
            <div style="margin-bottom:1.2rem">
              <label style="font-weight:600;font-size:0.92rem;display:block;margin-bottom:0.3rem">${cat.charAt(0).toUpperCase() + cat.slice(1)} Rating</label>
              <div style="display:flex;gap:0.3rem" id="fb-${cat}">
                ${[1,2,3,4,5].map(n => `<button type="button" class="fb-star" data-cat="${cat}" data-val="${n}" onclick="Portal.setRating('${cat}',${n})" style="background:none;border:none;font-size:1.8rem;cursor:pointer;color:var(--gray-200);transition:color 0.2s">\u2605</button>`).join('')}
              </div>
            </div>
          `).join('')}
          <div style="margin-bottom:1rem">
            <label style="font-weight:600;font-size:0.92rem;display:block;margin-bottom:0.3rem">Comments</label>
            <textarea id="fb-comments" rows="4" placeholder="Share your thoughts about the tour..." style="width:100%;padding:0.6rem;border:1.5px solid var(--gray-200);border-radius:var(--radius);font-family:inherit;font-size:0.88rem;resize:vertical"></textarea>
          </div>
          <button type="submit" class="btn-primary" style="width:100%;padding:0.8rem;font-size:1rem">Submit Feedback</button>
        </form>
      </div>`;
  },

  _feedbackRatings: {},

  setRating(category, value) {
    this._feedbackRatings[category] = value;
    const container = document.getElementById('fb-' + category);
    if (!container) return;
    container.querySelectorAll('.fb-star').forEach(btn => {
      const v = Number(btn.dataset.val);
      btn.style.color = v <= value ? 'var(--amber)' : 'var(--gray-200)';
    });
  },

  async submitFeedback(event) {
    event.preventDefault();
    const ratings = this._feedbackRatings;
    if (!ratings.overall) { alert('Please rate your overall experience.'); return; }

    const feedback = {
      overall: ratings.overall || 0,
      accommodation: ratings.accommodation || 0,
      activities: ratings.activities || 0,
      guide: ratings.guide || 0,
      comments: document.getElementById('fb-comments').value.trim(),
      submittedAt: new Date().toISOString()
    };

    const sessionCode = sessionStorage.getItem('portal_code') || 'client';
    try {
      await DB.firestore.collection('tours').doc(this.tourId).collection('feedback').doc(sessionCode).set(feedback);
      this._feedbackRatings = {};
      this.renderFeedback();
    } catch (e) {
      alert('Failed to submit feedback. Please try again.');
    }
  },

  // ── Payment Status ──
  // ── Family pays Odisea directly: its own total, dates and how to pay ──
  // Ground Agents' Wise "any amount" pay page (accepts bank transfer and Pay with Wise).
  WISE_PAY_URL: 'https://wise.com/pay/business/groundagentssolutionssl',
  // Stripe link where the payer types any amount in euros (minimum 50).
  // Each family's button adds client_reference_id=OT-<CODE>-pay, which the
  // website's Stripe webhook adds to payment.payments (see js/family-plan.js).
  CARD_ANY_URL: 'https://buy.stripe.com/9B6aEW0EU1Mt9yuaS94ko08',
  CARD_ANY_MIN: 50,

  _familyPaymentNumbers() {
    const pay = this._familyPayment || {};
    const r = FamilyPlan.compute(pay, this._familyChoices || {});
    const items = r.items;
    const next = items.find(i => i.status !== 'paid' && (Number(i.amount) || 0) > 0) || null;
    return { pay, items, total: r.total, paid: r.paid, balance: r.balance, cur: pay.currency || 'EUR', plan: r, next,
             // Still to pay on the next instalment (it may be partly paid already).
             nextLeft: next ? FamilyPlan.r2((Number(next.amount) || 0) - (Number(next.paidPart) || 0)) : 0,
             // Any-amount payments: one reference per family for every payment.
             flex: pay.flex !== false,
             // Never the portal code itself: it would end up on bank statements.
             familyRef: String(((pay.installments || []).find(x => x.key === 'deposit') || {}).reference || ('OT-F' + (this._familyId || ''))).replace(/-DEP$/, '') };
  },

  // "Make a payment": any amount, any time, by card, Wise or bank transfer.
  _flexPayCardHtml(n) {
    if (!n.flex || !n.next || !this._familyCode) return '';
    const esc = s => Portal._escapeHtml(String(s == null ? '' : s));
    const fmt = v => Portal._fmtCurrency(v, n.cur);
    const row = (k, v) => v ? `<div style="display:flex;justify-content:space-between;gap:1rem;padding:0.25rem 0;font-size:0.84rem;border-bottom:1px solid var(--gray-100)"><span style="color:var(--gray-400)">${esc(k)}</span><strong style="text-align:right;word-break:break-word">${esc(v)}</strong></div>` : '';
    const eur = (n.pay.bank && n.pay.bank.eur) || null;
    const us = (n.pay.bank && n.pay.bank.usd) || null;
    const cardUrl = /^https:\/\//.test(Portal.CARD_ANY_URL) ? Portal.CARD_ANY_URL.split('?')[0] + '?client_reference_id=' + encodeURIComponent('OT-' + this._familyCode + '-pay') : '';
    const wiseOn = n.pay.wise !== false;
    // Milestones: what the total paid must reach by each date.
    let run = 0;
    const steps = n.items.filter(i => (Number(i.amount) || 0) > 0).map(i => { run = FamilyPlan.r2(run + Number(i.amount)); return { due: i.due, target: run, done: n.paid >= run - 0.005 }; });
    const stepRows = steps.map(s => `<div style="display:flex;justify-content:space-between;gap:1rem;padding:0.3rem 0;font-size:0.84rem;border-bottom:1px solid var(--gray-100)">
        <span style="color:var(--gray-500)">By ${Portal._fmtDate(s.due)}</span>
        <span><strong style="color:${s.done ? 'var(--green)' : 'var(--navy)'}">${fmt(s.target)}</strong> paid in total${s.done ? ' &#10003;' : ''}</span></div>`).join('');
    return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem;border-left:4px solid var(--navy)">
        <div style="font-weight:700;color:var(--navy);margin-bottom:0.2rem">Make a payment</div>
        <p style="font-size:0.84rem;color:var(--gray-600);margin:0 0 0.6rem">You can pay <strong>any amount, whenever it suits you</strong>, in as many payments as you like. All that matters is that your total paid reaches each amount below by its date.</p>
        ${stepRows}
        <p style="font-size:0.9rem;color:var(--gray-600);margin:0.7rem 0 0.8rem">Still to pay by ${Portal._fmtDate(n.next.due)}: <strong style="color:var(--navy)">${fmt(n.nextLeft)}</strong></p>
        <div style="display:flex;flex-direction:column;gap:0.6rem">
          ${cardUrl ? `<div style="background:#FEF3C7;border:1px solid #F59E0B;border-radius:var(--radius-lg);padding:0.7rem 0.9rem;font-size:0.88rem;color:#78350F"><strong>Paying by card? Choose EUR first.</strong> The card page may open in US dollars ($). Tap the <strong>EUR</strong> button before you type the amount. If you type it in dollars, your payment will be about 10% short.</div>
          <a href="${Portal._escapeAttr(cardUrl)}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:0.7rem 1rem;background:var(--navy);color:white;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.9rem">Pay any amount by card</a>
          <p style="font-size:0.8rem;color:var(--gray-500);margin:0">On the card page, type the amount you want to pay <strong>in euros</strong> (minimum ${fmt(Portal.CARD_ANY_MIN)}). Your card converts it from dollars. Card payments show here automatically within a few minutes.${n.nextLeft < Portal.CARD_ANY_MIN ? ` For less than ${fmt(Portal.CARD_ANY_MIN)}, please use Wise or a bank transfer.` : ''}</p>` : ''}
          ${wiseOn ? `
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
            <label for="flex-wise-amt" style="font-size:0.84rem;color:var(--gray-600)">Amount in euros</label>
            <input id="flex-wise-amt" type="number" min="1" step="0.01" value="${n.nextLeft.toFixed(2)}" style="width:8rem;padding:0.45rem;border:1px solid var(--gray-200);border-radius:8px;font-size:0.9rem">
          </div>
          <a href="#" onclick="Portal.openFlexWise(event)" style="display:block;text-align:center;padding:0.7rem 1rem;background:#9FE870;color:#163300;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.9rem">Pay by bank transfer with Wise</a>
          <p style="font-size:0.8rem;color:var(--gray-500);margin:0">The Wise page opens with your amount in <strong>EUR</strong> and your reference already filled in. Please keep the currency in EUR: your bank or Wise converts it from dollars and shows you the exact cost before you confirm.</p>` : ''}
          ${(eur || us) ? `<details style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);padding:0.7rem 1rem">
            <summary style="cursor:pointer;font-weight:600;font-size:0.9rem;color:var(--navy)">Or pay from your own bank (account details)</summary>
            <div style="margin-top:0.7rem;font-size:0.84rem;color:var(--gray-600)">
              ${us ? `<div style="margin-bottom:0.9rem"><div style="font-weight:600;color:var(--navy);margin-bottom:0.3rem">From a US bank, in dollars (ACH)</div>
                <p style="margin-bottom:0.4rem">Send the dollar amount your bank shows for the euros you want to pay; we credit the euros that arrive.</p>
                ${row('Account name', us.name)}${row('Routing number', us.routing)}${row('Account number', us.account)}${row('Account type', us.type)}${row('Bank', us.bank)}</div>` : ''}
              ${eur ? `<div style="font-weight:600;color:var(--navy);margin-bottom:0.3rem">Bank transfer, in euros</div>
              <p style="margin-bottom:0.4rem">Send any amount in euros. Please choose the option where you cover all bank fees, so the full amount arrives.</p>
              ${row('Account name', eur.name)}${row('IBAN', eur.iban)}${row('BIC / SWIFT', eur.bic)}${row('Bank', eur.bank)}${row('Bank address', eur.address)}${eur.tip ? `<p style="margin-top:0.6rem;font-size:0.8rem;color:var(--gray-500)">${esc(eur.tip)}</p>` : ''}` : ''}
            </div></details>` : ''}
          <div style="background:var(--gray-50);border-radius:var(--radius-lg);padding:0.7rem 0.9rem;font-size:0.84rem;color:var(--gray-600)">
            <div>Your payment reference: <strong style="color:var(--navy)">${esc(n.familyRef)}</strong></div>
            <div style="margin-top:0.3rem">For transfers: always put this reference in the transfer description, and send us a quick message (Messages section) saying the amount, the date and whose account it came from. That way we can match it even if your bank cuts the reference.</div>
          </div>
        </div>
      </div>`;
  },

  openFlexWise(ev) {
    if (ev) ev.preventDefault();
    const n = this._familyPaymentNumbers();
    const v = Number((document.getElementById('flex-wise-amt') || {}).value);
    const amount = v > 0 ? Math.round(v * 100) / 100 : n.nextLeft;
    const url = Portal.WISE_PAY_URL + '?currency=EUR&amount=' + amount.toFixed(2) + '&description=' + encodeURIComponent(n.familyRef.slice(0, 35));
    window.open(url, '_blank', 'noopener');
  },

  // Payments received so far (any-amount payments), newest first.
  _flexHistoryHtml(n) {
    const list = (n.plan && n.plan.payments) || [];
    if (!list.length) return '';
    const fmt = v => Portal._fmtCurrency(v, n.cur);
    const via = { card: 'Card', wise: 'Wise', bank: 'Bank transfer', cash: 'Cash' };
    return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem">
        <div style="font-weight:700;color:var(--navy);margin-bottom:0.4rem">Payments received</div>
        ${list.slice().reverse().map(p => `<div style="display:flex;justify-content:space-between;gap:1rem;padding:0.3rem 0;font-size:0.84rem;border-bottom:1px solid var(--gray-100)">
          <span style="color:var(--gray-500)">${p.on ? Portal._fmtDate(p.on) : ''} &middot; ${Portal._escapeHtml(via[p.via] || p.via || '')}</span><strong style="color:${p.amount < 0 ? 'var(--red)' : 'var(--green)'}">${p.amount < 0 ? 'Refund ' : ''}${fmt(p.amount)}</strong></div>`).join('')}
      </div>`;
  },

  // Card link for a deposit-type instalment: the shared 500 EUR Stripe link,
  // with the quantity to set and the family/instalment reference.
  _depositCard(i, n) {
    const d = (n.pay.installments || []).find(x => x.key === 'deposit');
    const baseUrl = String((d && d.cardUrl) || '').split('?')[0];
    if (!/^https:\/\//.test(baseUrl) || !this._familyCode) return null;
    const per = Number(n.pay.depositPerTraveler) || 500;
    const qty = Math.round((Number(i.amount) || 0) / per);
    if (qty < 1) return null;
    return { url: baseUrl + '?client_reference_id=' + encodeURIComponent('OT-' + this._familyCode + '-' + i.key),
             note: 'On the payment page, please set the quantity to ' + qty + ' (' + qty + ' x ' + per + ' euros).' };
  },

  // How many travelers this family should register: the confirmed ones on a
  // Confirmed/TBC plan, otherwise the numbers Odisea set in the CRM.
  _familyExpected() {
    const pay = this._familyPayment;
    if (pay && FamilyPlan.isDynamic(pay)) return FamilyPlan.compute(pay, this._familyChoices || {}).confirmed;
    const f = this._familyData || {};
    return (f.numStudents || 0) + (f.numSiblings || 0) + (f.numAdults || 0);
  },

  // Confirmed travelers with no passenger record yet, matched by role.
  _unregisteredPlaces(places) {
    const pax = this._familyPaxList;
    if (!Array.isArray(pax)) return new Set();
    const norm = r => { r = String(r || '').toLowerCase(); return r === 'student' ? 'player' : (r === 'coach' ? 'adult' : r); };
    const have = {};
    pax.forEach(p => { const r = norm(p.role || 'player'); have[r] = (have[r] || 0) + 1; });
    const out = new Set();
    FamilyPlan.ROLES.forEach(role => {
      places.filter(p => p.status === 'confirmed' && p.role === role).forEach((p, idx) => { if (idx >= (have[role] || 0)) out.add(p.id); });
    });
    return out;
  },

  async _loadFamilyPax() {
    try {
      const list = await DB.getFamilyPassengers(this.tourId, this._familyId);
      this._familyPaxList = (list || []).filter(p => !p._removed && !Portal._isTourDirector(p));
    } catch (e) { this._familyPaxList = null; }
  },

  // Opens Passengers with the registration form filled with the name and role.
  async addTravelerFromPlace(placeId) {
    const p = (this._familyPaymentNumbers().plan.places || []).find(x => x.id === placeId);
    this.showSection('passengers');
    for (let i = 0; i < 50 && !document.getElementById('pax-form-container'); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
    this.showPassengerForm();
    if (!p) return;
    const first = document.getElementById('pf-first');
    const role = document.getElementById('pf-role');
    if (first && p.label) first.value = p.label;
    if (role) role.value = { player: 'Player', sibling: 'Sibling', adult: 'Adult' }[p.role] || 'Player';
    const form = document.getElementById('pax-form-container');
    if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  async setTravelerStatus(placeId, status) {
    const n = this._familyPaymentNumbers();
    const p = (n.plan.places || []).find(x => x.id === placeId);
    if (!p || (status === 'tbc' && !p.canTbc) || (status === 'confirmed' && !p.canConfirm)) return;
    const ch = Object.assign({ status: {}, added: [] }, this._familyChoices || {});
    ch.status = Object.assign({}, ch.status, { [placeId]: status });
    await this._saveFamilyChoices(ch);
  },

  async addPossibleTraveler() {
    const role = (document.getElementById('tbc-new-role') || {}).value;
    const label = String((document.getElementById('tbc-new-name') || {}).value || '').trim().slice(0, 60);
    if (!FamilyPlan.ROLES.includes(role)) return;
    const ch = Object.assign({ status: {}, added: [] }, this._familyChoices || {});
    const added = (ch.added || []).slice();
    if (added.length >= 10) return;
    const id = 'x' + Date.now().toString(36);
    added.push({ id, role, label });
    ch.added = added;
    ch.status = Object.assign({}, ch.status, { [id]: 'tbc' });
    await this._saveFamilyChoices(ch);
  },

  async removePossibleTraveler(id) {
    const ch = Object.assign({ status: {}, added: [] }, this._familyChoices || {});
    const p = (this._familyPaymentNumbers().plan.places || []).find(x => x.id === id);
    if (!p || !p.added || p.status !== 'tbc' || p.closed) return;
    ch.added = (ch.added || []).filter(a => a.id !== id);
    const st = Object.assign({}, ch.status); delete st[id]; ch.status = st;
    await this._saveFamilyChoices(ch);
  },

  async _saveFamilyChoices(ch) {
    const prev = this._familyChoices;
    this._familyChoices = ch;
    const r = FamilyPlan.compute(this._familyPayment || {}, ch);
    const doc = { status: ch.status || {}, added: ch.added || [], confirmedCount: r.confirmed, tbcCount: r.tbc,
                  updatedAt: new Date().toISOString(), familyId: String(this._familyId) };
    try {
      await DB.firestore.collection('tours').doc(String(this.tourId)).collection('familyChoices').doc(String(this._familyId)).set(doc);
    } catch (e) {
      this._familyChoices = prev;
      Portal._toast ? Portal._toast('Could not save, please try again.') : console.warn(e);
    }
    this.renderFamilyPaymentPanel();
    const sum = document.getElementById('overview-payment-summary');
    if (sum) sum.innerHTML = this._familyPaymentSummaryHtml();
  },

  _travelersCardHtml(n) {
    const r = n.plan;
    if (!r || !r.dynamic) return '';
    const esc = s => Portal._escapeHtml(String(s == null ? '' : s));
    const fmt = v => Portal._fmtCurrency(v, n.cur);
    const roleName = { player: 'Player', sibling: 'Sibling', adult: 'Adult' };
    const closed = r.places.some(p => p.closed);
    const btn = (on, label, click, enabled, color) => `<button ${enabled ? `onclick="${click}"` : 'disabled'} style="padding:0.35rem 0.7rem;font-size:0.8rem;font-weight:600;border-radius:999px;cursor:${enabled ? 'pointer' : 'default'};border:1.5px solid ${on ? color : 'var(--gray-200)'};background:${on ? color : 'white'};color:${on ? 'white' : (enabled ? 'var(--gray-500)' : 'var(--gray-300)')}">${label}</button>`;
    if (this._familyPaxList === undefined) { this._familyPaxList = null; this._loadFamilyPax().then(() => { if (this.currentSection === 'payments') this.renderFamilyPaymentPanel(); }); }
    const missing = this._unregisteredPlaces(r.places);
    const rows = r.places.map(p => {
      const conf = p.status === 'confirmed';
      const nm = p.label ? esc(p.label) + "'s" : 'their';
      const regNote = conf && missing.has(p.id)
        ? `<button onclick="Portal.addTravelerFromPlace('${p.id}')" style="margin-top:0.3rem;padding:0.25rem 0.6rem;font-size:0.75rem;font-weight:600;border:1px solid var(--navy);background:white;color:var(--navy);border-radius:999px;cursor:pointer">Now add ${nm} passport details &rarr;</button>`
        : '';
      const who = (p.label ? esc(p.label) + ' &middot; ' : '') + roleName[p.role];
      const price = p.free ? 'Included' : fmt(p.price);
      const lockNote = conf && !p.canTbc && !p.free && !p.closed ? '<div style="font-size:0.72rem;color:var(--gray-400)">Deposit paid: to change, message us</div>' : '';
      const closedNote = p.closed && !conf ? '<div style="font-size:0.72rem;color:var(--gray-400)">Not travelling</div>' : '';
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;padding:0.55rem 0;border-top:1px solid var(--gray-100);flex-wrap:wrap">
        <div style="min-width:0"><div style="font-weight:600;color:var(--navy);font-size:0.9rem">${who}</div>
          <div style="font-size:0.78rem;color:${conf ? 'var(--gray-500)' : 'var(--gray-400)'}">${conf ? price : (p.free ? 'Included' : price + ' if confirmed, not charged yet')}</div>${lockNote}${closedNote}${regNote}</div>
        <div style="display:flex;gap:0.35rem;align-items:center">
          ${btn(conf, 'Confirmed', `Portal.setTravelerStatus('${p.id}','confirmed')`, p.canConfirm, 'var(--green)')}
          ${btn(!conf, 'TBC', `Portal.setTravelerStatus('${p.id}','tbc')`, p.canTbc, 'var(--amber, #d97706)')}
          ${p.added && !conf && !p.closed ? `<button onclick="Portal.removePossibleTraveler('${p.id}')" title="Remove" style="border:none;background:none;color:var(--gray-300);font-size:1.1rem;cursor:pointer">&times;</button>` : ''}
        </div></div>`;
    }).join('');
    const add = closed ? '' : `
      <details style="margin-top:0.6rem"><summary style="cursor:pointer;font-size:0.85rem;font-weight:600;color:var(--navy)">+ Add a possible traveler (TBC)</summary>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.5rem">
          <select id="tbc-new-role" style="padding:0.4rem;border:1px solid var(--gray-200);border-radius:8px;font-size:0.85rem">
            <option value="adult">Adult (${fmt(n.pay.prices.adult)})</option><option value="sibling">Sibling under 12 (${fmt(n.pay.prices.sibling)})</option><option value="player">Player (${fmt(n.pay.prices.player)})</option></select>
          <input id="tbc-new-name" maxlength="60" placeholder="Name (optional)" style="flex:1;min-width:8rem;padding:0.4rem;border:1px solid var(--gray-200);border-radius:8px;font-size:0.85rem">
          <button onclick="Portal.addPossibleTraveler()" style="padding:0.4rem 0.9rem;background:var(--navy);color:white;border:none;border-radius:8px;font-weight:600;font-size:0.85rem;cursor:pointer">Add</button>
        </div></details>`;
    return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:1rem">
        <div style="font-weight:700;color:var(--navy);margin-bottom:0.2rem">Who is travelling</div>
        <p style="font-size:0.8rem;color:var(--gray-500);margin:0 0 0.4rem">You only pay for <strong>Confirmed</strong> travelers. Mark anyone not sure yet as <strong>TBC</strong>: it costs nothing now${r.tbcDeadline ? `, and you can confirm them until <strong>${Portal._fmtDate(r.tbcDeadline)}</strong>` : ''}. Your total and payments below update straight away. TBC travelers do not need passport details until they are confirmed.</p>
        ${rows}${add}
        ${closed ? `<p style="font-size:0.78rem;color:var(--gray-400);margin:0.6rem 0 0">The deadline for TBC travelers has passed. To make a change, please message us.</p>` : ''}
      </div>`;
  },

  _familyPaymentSummaryHtml() {
    const n = this._familyPaymentNumbers();
    const fmt = v => Portal._fmtCurrency(v, n.cur);
    return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-top:1rem;box-shadow:var(--shadow);cursor:pointer" onclick="Portal.showSection('payments')">
        <h4 style="font-family:var(--font-display);color:var(--navy);margin-bottom:0.5rem;font-size:1.05rem">Payments</h4>
        ${n.next
          ? `<p style="font-size:0.9rem;color:var(--gray-600)">${n.flex ? 'Still to pay' : 'Next payment'}: <strong>${fmt(n.nextLeft)}</strong> by ${Portal._fmtDate(n.next.due)}</p>`
          : `<p style="font-size:0.9rem;color:var(--green);font-weight:600">All paid. Thank you!</p>`}
        <p style="font-size:0.78rem;color:var(--gray-400);margin-top:0.3rem">Paid ${fmt(n.paid)} of ${fmt(n.total)} &mdash; tap for details and how to pay</p>
      </div>`;
  },

  renderFamilyPaymentPanel() {
    const container = document.getElementById('section-payments');
    const n = this._familyPaymentNumbers();
    const esc = s => Portal._escapeHtml(String(s == null ? '' : s));
    const fmt = v => Portal._fmtCurrency(v, n.cur);
    const usd = v => '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const row = (k, v) => v ? `<div style="display:flex;justify-content:space-between;gap:1rem;padding:0.25rem 0;font-size:0.84rem;border-bottom:1px solid var(--gray-100)"><span style="color:var(--gray-400)">${esc(k)}</span><strong style="text-align:right;word-break:break-word">${esc(v)}</strong></div>` : '';
    const eur = (n.pay.bank && n.pay.bank.eur) || null;
    const us = (n.pay.bank && n.pay.bank.usd) || null;

    const installment = i => {
      const amount = Number(i.amount) || 0;
      const paid = i.status === 'paid';
      const isNext = n.next && n.next === i;
      if (!paid && !amount) {
        return `<div style="background:white;border-radius:var(--radius-lg);padding:1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:0.9rem;opacity:0.7">
          <div style="display:flex;justify-content:space-between;gap:1rem"><div><div style="font-weight:700;color:var(--navy)">${esc(i.label)}</div>
          <div style="font-size:0.8rem;color:var(--gray-400)">Nothing to pay with no confirmed travelers</div></div><div style="font-weight:700">${fmt(0)}</div></div></div>`;
      }
      const dyn = n.plan && n.plan.dynamic;
      const depCard = dyn && (i.key === 'deposit' || /^extra\d+$/.test(i.key)) ? this._depositCard(i, n) : null;
      // In a Confirmed/TBC plan only the 500-per-traveler deposit link fits a
      // changing amount; fixed card links for later payments are not shown.
      const cardUrl = dyn ? (depCard ? depCard.url : '') : (/^https:\/\//.test(i.cardUrl || '') ? i.cardUrl : '');
      if (depCard) i = Object.assign({}, i, { cardNote: depCard.note, cardAmount: 0 });
      const cardAmount = Number(i.cardAmount) || amount;
      const usAmount = Number(i.usdAmount) || 0;
      // Wise pay link with the amount, currency and reference pre-filled.
      // The family can still change the fields, hence the note under the button.
      const wiseUrl = n.pay.wise === false || !amount ? '' :
        Portal.WISE_PAY_URL + '?currency=EUR&amount=' + amount.toFixed(2) +
        '&description=' + encodeURIComponent(String(i.reference || '').slice(0, 35));
      return `
      <div style="background:white;border-radius:var(--radius-lg);padding:1.1rem 1.2rem;box-shadow:var(--shadow);margin-bottom:0.9rem;${isNext ? 'border-left:4px solid var(--navy)' : ''}">
        <div style="display:flex;justify-content:space-between;gap:1rem;align-items:baseline">
          <div>
            <div style="font-weight:700;color:var(--navy)">${esc(i.label)}</div>
            <div style="font-size:0.8rem;color:var(--gray-400)">${paid ? 'Received' + (i.paidOn ? ' ' + Portal._fmtDate(i.paidOn) : '') : 'Due by ' + Portal._fmtDate(i.due)}</div>
            ${!paid && Number(i.paidPart) > 0 ? `<div style="font-size:0.8rem;color:var(--green);font-weight:600">${fmt(i.paidPart)} paid &middot; ${fmt(amount - Number(i.paidPart))} still to pay</div>` : ''}
          </div>
          <div style="font-weight:700;font-size:1.1rem;color:${paid ? 'var(--green)' : 'var(--navy)'}">${fmt(amount)}${paid ? ' &#10003;' : ''}</div>
        </div>
        ${paid || n.flex ? '' : `
        <div style="margin-top:0.9rem;display:flex;flex-direction:column;gap:0.6rem">
          ${cardUrl ? `<a href="${Portal._escapeAttr(cardUrl)}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:0.7rem 1rem;background:var(--navy);color:white;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.9rem">Pay by card${cardAmount !== amount ? ' &middot; ' + fmt(cardAmount) : ''}</a>${i.cardNote ? `<p style="font-size:0.8rem;color:var(--gray-500);margin:0">${esc(i.cardNote)}</p>` : ''}` : ''}
          ${wiseUrl ? `<a href="${Portal._escapeAttr(wiseUrl)}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:0.7rem 1rem;background:#9FE870;color:#163300;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.9rem">Pay by bank transfer with Wise &middot; ${fmt(amount)}</a>
          <p style="font-size:0.8rem;color:var(--gray-500);margin:0">The Wise page opens with <strong>${fmt(amount)}</strong> in <strong>EUR</strong> and your reference already filled in. Please do not change the currency to USD: the amount is in euros. Your bank or Wise converts it from dollars and shows you the exact cost before you confirm.</p>` : ''}
          ${(eur || us) ? `<details style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);padding:0.7rem 1rem">
            <summary style="cursor:pointer;font-weight:600;font-size:0.9rem;color:var(--navy)">${wiseUrl ? 'Or pay from your own bank (account details)' : 'Pay by bank transfer'}</summary>
            <div style="margin-top:0.7rem;font-size:0.84rem;color:var(--gray-600)">
              <p style="margin-bottom:0.6rem">Please always use this reference: <strong>${esc(i.reference)}</strong></p>
              ${us && usAmount ? `
              <div style="margin-bottom:0.9rem">
                <div style="font-weight:600;color:var(--navy);margin-bottom:0.3rem">From a US bank, in dollars (ACH)</div>
                <p style="margin-bottom:0.4rem">Send <strong>${usd(usAmount)}</strong>${i.usdValidUntil ? ' by ' + Portal._fmtDate(i.usdValidUntil) : ''}.</p>
                ${row('Account name', us.name)}${row('Routing number', us.routing)}${row('Account number', us.account)}${row('Account type', us.type)}${row('Bank', us.bank)}
              </div>` : ''}
              ${eur ? `
              <div>
                <div style="font-weight:600;color:var(--navy);margin-bottom:0.3rem">Bank transfer, in euros</div>
                <p style="margin-bottom:0.4rem">Send <strong>${fmt(amount)}</strong>. Please choose the option where you cover all bank fees, so the full amount arrives.</p>
                ${row('Account name', eur.name)}${row('IBAN', eur.iban)}${row('BIC / SWIFT', eur.bic)}${row('Bank', eur.bank)}${row('Bank address', eur.address)}${eur.tip ? `<p style="margin-top:0.6rem;font-size:0.8rem;color:var(--gray-500)">${esc(eur.tip)}</p>` : ''}
              </div>` : ''}
            </div>
          </details>` : ''}
        </div>`}
      </div>`;
    };

    container.innerHTML = `
      <div class="section-header">
        <h2>Payments</h2>
        <p>Your trip total, due dates and how to pay</p>
      </div>
      <div style="background:white;border-radius:var(--radius-lg);padding:1.1rem;box-shadow:var(--shadow);margin-bottom:1rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.6rem;text-align:center">
        <div><div style="font-size:0.7rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Total</div><div style="font-weight:700;color:var(--navy)">${fmt(n.total)}</div></div>
        <div><div style="font-size:0.7rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Paid</div><div style="font-weight:700;color:var(--green)">${fmt(n.paid)}</div></div>
        <div><div style="font-size:0.7rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Balance</div><div style="font-weight:700;color:${n.balance > 0 ? 'var(--red)' : 'var(--green)'}">${fmt(n.balance)}</div></div>
      </div>
      ${this._travelersCardHtml(n)}
      ${this._flexPayCardHtml(n)}
      ${n.flex ? '<div style="font-weight:700;color:var(--navy);margin:0.4rem 0.2rem 0.6rem">Payment schedule</div>' : ''}
      ${n.items.map(installment).join('')}
      ${this._flexHistoryHtml(n)}
      ${n.plan && n.plan.credit ? `<p style="font-size:0.85rem;color:var(--green);margin:0 0.2rem 0.8rem">You have ${fmt(n.plan.credit)} in credit. We will contact you about it.</p>` : ''}
      <p style="font-size:0.8rem;color:var(--gray-400);margin:0.4rem 0.2rem 1rem">${n.flex ? 'Payments of any amount count towards the schedule in order: first the deposit, then the second payment, then the final balance. ' : ''}Card payments made with the button above show here automatically within a few minutes. Bank transfers (including Wise) are added by hand once they reach our bank, usually within 3 to 6 working days. You do not need to send proof, but you are welcome to message us. Any questions? Send us a message from the Messages section.</p>`;
  },

  async renderPaymentStatus() {
    if (this._portalMode === 'family' && this._familyPayment) {
      this._familyPaxList = undefined;   // re-read: they may have just registered someone
      this.renderFamilyPaymentPanel();
      return;
    }
    const container = document.getElementById('section-payments');
    if (!Portal._paymentsVisible()) { if (container) container.innerHTML = ''; return; }
    const t = this.tourData;
    if (!t) return;

    const isFamily = this._portalMode === 'family' && this._familyId;

    // Load invoices: family-scoped or all
    let invoices = [];
    try {
      if (isFamily) {
        invoices = await DB.getTourInvoicesForFamily(this.tourId, this._familyId);
      } else {
        invoices = await DB.getTourInvoices(this.tourId);
      }
    } catch (e) {}

    this._paymentInvoices = invoices;

    if (!invoices.length) {
      container.innerHTML = `
        <div class="section-header"><h2>Payments</h2><p>Your payment status</p></div>
        <div class="empty-state"><p>No invoices available yet. Contact your tour operator for payment details.</p></div>`;
      return;
    }

    const totalDue = invoices.reduce((s, i) => s + (Number(i.amount) || 0), 0);
    const totalPaid = invoices.reduce((s, i) => s + (i.payments || []).reduce((ps, p) => ps + Number(p.amount), 0), 0);
    const balance = totalDue - totalPaid;
    const pctPaid = totalDue > 0 ? Math.min(100, Math.round(totalPaid / totalDue * 100)) : 0;
    const cur = invoices[0].currency || t.currency || 'EUR';

    container.innerHTML = `
      <div class="section-header"><h2>Payments</h2><p>Track your payment progress</p></div>
      <div style="background:white;border-radius:var(--radius-lg);padding:1.5rem;box-shadow:var(--shadow);margin-bottom:1rem">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.2rem;text-align:center">
          <div>
            <div style="font-size:0.78rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Total Due</div>
            <div style="font-size:1.3rem;font-weight:700;color:var(--navy)">${Portal._fmtCurrency(totalDue, cur)}</div>
          </div>
          <div>
            <div style="font-size:0.78rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Paid</div>
            <div style="font-size:1.3rem;font-weight:700;color:var(--green)">${Portal._fmtCurrency(totalPaid, cur)}</div>
          </div>
          <div>
            <div style="font-size:0.78rem;color:var(--gray-400);text-transform:uppercase;font-weight:600">Balance</div>
            <div style="font-size:1.3rem;font-weight:700;color:${balance > 0 ? 'var(--red)' : 'var(--green)'}">${Portal._fmtCurrency(balance, cur)}</div>
          </div>
        </div>
        <div style="background:var(--gray-100);border-radius:10px;height:12px;overflow:hidden;margin-bottom:0.5rem">
          <div style="background:${pctPaid >= 100 ? 'var(--green)' : 'var(--amber)'};height:100%;width:${pctPaid}%;border-radius:10px;transition:width 0.5s"></div>
        </div>
        <p style="text-align:center;font-size:0.82rem;color:var(--gray-400)">${pctPaid}% paid</p>
      </div>

      ${invoices.map(inv => {
        const paid = (inv.payments || []).reduce((s, p) => s + Number(p.amount), 0);
        const invBalance = Number(inv.amount) - paid;
        const schedule = inv.paymentSchedule || [];
        // Per-invoice payment links win; tour-level links are a fallback so legacy tours keep working.
        const cardLink = inv.paymentLinkCard || t.portalPaymentCard || '';
        const wiseLink = inv.paymentLinkWise || t.portalPaymentWise || '';
        const wiseRef  = inv.wiseReference || '';
        const showPay  = invBalance > 0 && (cardLink || wiseLink || wiseRef);
        return `
          <div style="background:white;border-radius:var(--radius-lg);padding:1.2rem;margin-bottom:1rem;box-shadow:var(--shadow)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem">
              <div style="display:flex;align-items:center;gap:0.5rem">
                <h3 style="font-size:0.95rem;color:var(--navy)">${inv.number || 'Invoice'}</h3>
                <button onclick="Portal.downloadInvoice(${inv.id})" style="background:none;border:1.5px solid var(--navy);color:var(--navy);border-radius:var(--radius);padding:0.2rem 0.5rem;font-size:0.72rem;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:0.3rem">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  PDF
                </button>
              </div>
              <span style="font-weight:700;color:${invBalance <= 0 ? 'var(--green)' : 'var(--red)'}">${Portal._fmtCurrency(invBalance, inv.currency || cur)} ${invBalance <= 0 ? 'PAID' : 'due'}</span>
            </div>
            ${schedule.length ? `
              <div style="margin-bottom:0.8rem">
                <div style="font-size:0.82rem;font-weight:600;color:var(--gray-500);margin-bottom:0.5rem">Payment Schedule</div>
                ${(() => {
                  // A milestone counts as paid once payments cover EVERYTHING up to and including it,
                  // not just its own amount - otherwise a large final instalment ticks itself off as
                  // soon as the smaller deposits before it add up past it. An explicit stored status wins.
                  let cumulative = 0;
                  return schedule.map(ms => {
                  const msAmount = ms.amount || (ms.percentage ? Number(inv.amount) * ms.percentage / 100 : 0);
                  cumulative += msAmount;
                  const msPaid = ms.status ? ms.status === 'Paid' : paid >= cumulative - 0.01;
                  return `<div style="display:flex;align-items:center;gap:0.5rem;padding:0.4rem 0;border-bottom:1px solid var(--gray-50)">
                    <span style="color:${msPaid ? 'var(--green)' : 'var(--gray-300)'};font-size:1.1rem">${msPaid ? '\u2713' : '\u25CB'}</span>
                    <span style="flex:1;font-size:0.85rem;${msPaid ? 'text-decoration:line-through;color:var(--gray-400)' : ''}">${ms.label || 'Payment'}</span>
                    <span style="font-weight:600;font-size:0.85rem">${Portal._fmtCurrency(msAmount, inv.currency || cur)}</span>
                    ${ms.dueDate ? '<span style="font-size:0.78rem;color:var(--gray-400)">' + Portal._fmtDate(ms.dueDate) + '</span>' : ''}
                    ${!msPaid ? '<span style="font-size:0.72rem;font-weight:700;color:var(--red);text-transform:uppercase;letter-spacing:0.04em">Due</span>' : ''}
                  </div>`;
                  }).join('');
                })()}
              </div>
            ` : ''}
            ${(inv.payments || []).length ? `
              <div style="font-size:0.82rem;font-weight:600;color:var(--gray-500);margin-bottom:0.3rem">Payment History</div>
              ${(inv.payments || []).map(p => `
                <div style="display:flex;justify-content:space-between;padding:0.3rem 0;font-size:0.82rem;border-bottom:1px solid var(--gray-50)">
                  <span>${Portal._fmtDate(p.date)}</span>
                  <span style="font-weight:600;color:var(--green)">+${Portal._fmtCurrency(Number(p.amount), inv.currency || cur)}</span>
                </div>
              `).join('')}
            ` : ''}
            ${showPay ? `
              <div style="border-top:1px dashed var(--gray-200);margin-top:0.8rem;padding-top:0.8rem">
                <div style="font-size:0.82rem;font-weight:600;color:var(--gray-500);margin-bottom:0.5rem">Pay this invoice</div>
                ${wiseRef ? `
                  <div style="background:#F4FBE8;border:1px solid #C7E89A;border-radius:var(--radius);padding:0.6rem 0.8rem;margin-bottom:0.6rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem">
                    <div>
                      <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:#3F6B12;font-weight:700">Your Wise reference</div>
                      <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:0.95rem;font-weight:700;color:#1F3A05;letter-spacing:0.02em">${Portal._escapeAttr(wiseRef)}</div>
                      <div style="font-size:0.74rem;color:#3F6B12;margin-top:0.15rem">Quote this code on your transfer so we can match it to your invoice.</div>
                    </div>
                    <button onclick="navigator.clipboard&amp;&amp;navigator.clipboard.writeText('${Portal._escapeAttr(wiseRef)}');this.textContent='Copied';setTimeout(()=>this.textContent='Copy',1600)" style="background:white;border:1.5px solid #3F6B12;color:#3F6B12;border-radius:var(--radius);padding:0.35rem 0.7rem;font-size:0.78rem;font-weight:600;cursor:pointer">Copy</button>
                  </div>` : ''}
                <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
                  ${cardLink ? '<a href="' + Portal._escapeAttr(cardLink) + '" target="_blank" rel="noopener" style="flex:1;min-width:160px;display:flex;align-items:center;justify-content:center;gap:0.5rem;padding:0.7rem;background:var(--navy);color:white;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.88rem">Pay by Card</a>' : ''}
                  ${wiseLink ? '<a href="' + Portal._escapeAttr(wiseLink) + '" target="_blank" rel="noopener" style="flex:1;min-width:160px;display:flex;align-items:center;justify-content:center;gap:0.5rem;padding:0.7rem;background:#9FE870;color:#163300;border-radius:var(--radius-lg);text-decoration:none;font-weight:600;font-size:0.88rem">Pay via Wise</a>' : ''}
                </div>
              </div>
            ` : ''}
          </div>`;
      }).join('')}`;
  },

  downloadInvoice(invoiceId) {
    const allInv = (this._paymentInvoices || []).concat(this._invoices || []);
    const inv = allInv.find(x => x.id === invoiceId);
    if (!inv) { alert('Invoice not found.'); return; }
    const source = this.tourData || {};
    if (typeof PDFQuote !== 'undefined' && PDFQuote._openInvoiceWindow) {
      PDFQuote._openInvoiceWindow(inv, source, PDFQuote.LOGO_URI);
    } else {
      alert('PDF generator not available. Please try again.');
    }
  },

  // ── Terms & Conditions Section ──
  renderTerms() {
    const container = document.getElementById('section-terms');
    const t = Portal._t.bind(Portal);
    const sectionStyle = 'background:white;border-radius:var(--radius-lg);padding:1.2rem 1.3rem;box-shadow:var(--shadow);margin-bottom:1rem';
    const h3Style = 'font-size:1rem;font-weight:700;color:var(--navy);margin:0 0 0.6rem';
    const pStyle = 'font-size:0.88rem;color:var(--gray-600);line-height:1.65;margin:0 0 0.6rem';
    const lastP = 'font-size:0.88rem;color:var(--gray-600);line-height:1.65;margin:0';

    container.innerHTML = `
      <div class="section-header">
        <h2>${t('termsTitle')}</h2>
        <p style="font-size:0.85rem;color:var(--gray-400)">${t('termsLastUpdated')}: February 2026</p>
      </div>

      <div style="${sectionStyle}">
        <p style="${lastP}">${t('termsIntro')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">1. ${t('termsBooking')}</h3>
        <p style="${pStyle}">${t('termsBookingP1')}</p>
        <p style="${lastP}">${t('termsBookingP2')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">2. ${t('termsPayment')}</h3>
        <p style="${pStyle}">${t('termsPaymentP1')}</p>
        <p style="${pStyle}">${t('termsPaymentP2')}</p>
        <p style="${lastP}">${t('termsPaymentP3')}</p>
      </div>

      <div style="${sectionStyle};border-left:4px solid var(--red)">
        <h3 style="${h3Style};color:var(--red)">3. ${t('termsCancellation')}</h3>
        <p style="${pStyle};font-weight:600">${t('termsCancellationP1')}</p>
        <p style="${pStyle}">${t('termsCancellationP2')}</p>
        <div style="margin:0.6rem 0 1rem;border-radius:var(--radius);overflow:hidden;border:1px solid var(--gray-100)">
          <div style="display:flex;align-items:center;padding:0.55rem 0.8rem;background:var(--green);color:white;font-size:0.84rem;font-weight:600;gap:0.5rem">
            <span style="font-size:1.1rem">90+</span><span style="flex:1">${t('termsCancellationTier1')}</span>
          </div>
          <div style="display:flex;align-items:center;padding:0.55rem 0.8rem;background:var(--amber);color:white;font-size:0.84rem;font-weight:600;gap:0.5rem">
            <span style="font-size:1.1rem">60–89</span><span style="flex:1">${t('termsCancellationTier2')}</span>
          </div>
          <div style="display:flex;align-items:center;padding:0.55rem 0.8rem;background:#e67e22;color:white;font-size:0.84rem;font-weight:600;gap:0.5rem">
            <span style="font-size:1.1rem">30–59</span><span style="flex:1">${t('termsCancellationTier3')}</span>
          </div>
          <div style="display:flex;align-items:center;padding:0.55rem 0.8rem;background:var(--red);color:white;font-size:0.84rem;font-weight:600;gap:0.5rem">
            <span style="font-size:1.1rem">&lt;30</span><span style="flex:1">${t('termsCancellationTier4')}</span>
          </div>
        </div>
        <p style="${pStyle}">${t('termsCancellationP3')}</p>
        <p style="${lastP}">${t('termsCancellationP4')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">4. ${t('termsChanges')}</h3>
        <p style="${pStyle}">${t('termsChangesP1')}</p>
        <p style="${pStyle}"><strong>${t('termsChangesActivities')}</strong></p>
        <p style="${pStyle}">${t('termsChangesP2')}</p>
        <p style="${lastP}">${t('termsChangesP3')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">5. ${t('termsTravel')}</h3>
        <p style="${pStyle}">${t('termsTravelP1')}</p>
        <p style="${lastP}">${t('termsTravelP2')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">6. ${t('termsLiability')}</h3>
        <p style="${pStyle}">${t('termsLiabilityP1')}</p>
        <p style="${lastP}">${t('termsLiabilityP2')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">7. ${t('termsConduct')}</h3>
        <p style="${lastP}">${t('termsConductP1')}</p>
      </div>

      <div style="${sectionStyle}">
        <h3 style="${h3Style}">8. ${t('termsContact')}</h3>
        <p style="${lastP}">${t('termsContactP1')}</p>
      </div>`;
  },

  // ── Flights Section ──
  async renderFlights() {
    const container = document.getElementById('section-flights');
    if (!container) return;

    const isFamily = this._portalMode === 'family' && this._familyId;

    // Load existing flight data
    container.innerHTML = '<div style="text-align:center;padding:2rem"><div class="spinner"></div></div>';
    if (isFamily) {
      this._flightData = await DB.getFamilyFlight(this.tourId, this._familyId);
    } else {
      this._flightData = await DB.getTourFlights(this.tourId);
    }
    const f = this._flightData || {};
    const arr = f.arrival || {};
    const ret = f.return || {};
    const isSubmitted = !!(arr.flightNumber || ret.flightNumber);
    const t = this.tourData || {};
    const arrEarly = !!arr.ownArrangement;
    const retLate = !!ret.ownArrangement;
    const statusTag = isSubmitted
      ? `<span style="background:rgba(46,204,113,0.12);color:#1e8449;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.78rem;font-weight:600">${Portal._t('flightsSubmitted')}</span>`
      : `<span style="background:rgba(231,76,60,0.12);color:#c0392b;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.78rem;font-weight:600">${Portal._t('flightsNotSubmitted')}</span>`;

    container.innerHTML = `
      <div class="section-header">
        <h2>${Portal._t('flightDetails')}</h2>
        <p style="display:flex;align-items:center;gap:0.5rem">${this._familyData ? this._familyData.name : ''} ${statusTag}</p>
      </div>
      <form onsubmit="Portal.saveFlights(event)">
        <div style="background:var(--gray-50);border-radius:var(--radius-lg);padding:0.8rem 1rem;margin-bottom:1rem;font-size:0.85rem;line-height:1.5;color:var(--gray-500)">
          ${Portal._t('flightsIntro')}
          ${t.startDate ? `<div style="margin-top:0.3rem"><strong style="color:var(--navy)">${Portal._t('groupArrivalDay')}:</strong> ${Portal._fmtDate(t.startDate)} &middot; <strong style="color:var(--navy)">${Portal._t('groupDepartureDay')}:</strong> ${Portal._fmtDate(t.endDate)}</div>` : ''}
        </div>
        <div class="flight-section">
          <div class="flight-section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5 5.1 3 -1.9 1.9-2.1-.5-.6.6 2.6 1.5 1.5 2.6.6-.6-.5-2.1 1.9-1.9 3 5.1.5-.3c.4-.2.6-.6.5-1.1z"/></svg>
            ${Portal._t('arrivalFlight')}
          </div>
          <label style="display:flex;gap:0.5rem;align-items:flex-start;font-size:0.86rem;margin-bottom:0.6rem;cursor:pointer">
            <input type="checkbox" id="fl-arr-early" ${arrEarly ? 'checked' : ''} onchange="Portal._toggleOwnDate('arr', this.checked)" style="width:18px;height:18px;margin-top:0.1rem;flex-shrink:0"> ${Portal._t('arriveEarlier')}
          </label>
          <div id="fl-arr-early-note" style="display:${arrEarly ? 'block' : 'none'};background:#eef6ff;border-radius:var(--radius);padding:0.6rem 0.8rem;font-size:0.82rem;margin-bottom:0.6rem;line-height:1.45">${Portal._t('arriveEarlierNote')}</div>
          <div class="form-row form-row-2">
            <div class="form-group"><label id="fl-arr-date-label">${arrEarly ? Portal._t('yourArrivalDate') : Portal._t('flightDate')}</label><input type="date" id="fl-arr-date" value="${Portal._escapeAttr(arrEarly ? (arr.date || '') : (t.startDate || arr.date || ''))}" ${arrEarly ? (t.startDate ? 'max="' + t.startDate + '"' : '') : 'readonly style="background:var(--gray-50)"'}></div>
            <div class="form-group"><label>${Portal._t('flightNumber')}</label><input id="fl-arr-number" placeholder="e.g. BA2472" value="${Portal._escapeAttr(arr.flightNumber || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('airline')}</label><input id="fl-arr-airline" placeholder="e.g. British Airways" value="${Portal._escapeAttr(arr.airline || '')}"></div>
            <div class="form-group"><label>${Portal._t('terminal')}</label><input id="fl-arr-terminal" placeholder="e.g. T5" value="${Portal._escapeAttr(arr.terminal || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('departureAirport')}</label><input id="fl-arr-dep-airport" placeholder="e.g. LHR" value="${Portal._escapeAttr(arr.departureAirport || '')}"></div>
            <div class="form-group"><label>${Portal._t('arrivalAirport')}</label><input id="fl-arr-arr-airport" placeholder="e.g. MAD" value="${Portal._escapeAttr(arr.arrivalAirport || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('departureTime')}</label><input type="time" id="fl-arr-dep-time" value="${Portal._escapeAttr(arr.departureTime || '')}"></div>
            <div class="form-group"><label>${Portal._t('arrivalTime')}</label><input type="time" id="fl-arr-arr-time" value="${Portal._escapeAttr(arr.arrivalTime || '')}"></div>
          </div>
          <div class="form-group"><label>${Portal._t('flightNotes')}</label><input id="fl-arr-notes" placeholder="" value="${Portal._escapeAttr(arr.notes || '')}"></div>
        </div>

        <div class="flight-section">
          <div class="flight-section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="transform:scaleX(-1)"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5 5.1 3 -1.9 1.9-2.1-.5-.6.6 2.6 1.5 1.5 2.6.6-.6-.5-2.1 1.9-1.9 3 5.1.5-.3c.4-.2.6-.6.5-1.1z"/></svg>
            ${Portal._t('returnFlight')}
          </div>
          <label style="display:flex;gap:0.5rem;align-items:flex-start;font-size:0.86rem;margin-bottom:0.6rem;cursor:pointer">
            <input type="checkbox" id="fl-ret-late" ${retLate ? 'checked' : ''} onchange="Portal._toggleOwnDate('ret', this.checked)" style="width:18px;height:18px;margin-top:0.1rem;flex-shrink:0"> ${Portal._t('leaveLater')}
          </label>
          <div id="fl-ret-late-note" style="display:${retLate ? 'block' : 'none'};background:#eef6ff;border-radius:var(--radius);padding:0.6rem 0.8rem;font-size:0.82rem;margin-bottom:0.6rem;line-height:1.45">${Portal._t('leaveLaterNote')}</div>
          <div class="form-row form-row-2">
            <div class="form-group"><label id="fl-ret-date-label">${retLate ? Portal._t('yourDepartureDate') : Portal._t('flightDate')}</label><input type="date" id="fl-ret-date" value="${Portal._escapeAttr(retLate ? (ret.date || '') : (t.endDate || ret.date || ''))}" ${retLate ? (t.endDate ? 'min="' + t.endDate + '"' : '') : 'readonly style="background:var(--gray-50)"'}></div>
            <div class="form-group"><label>${Portal._t('flightNumber')}</label><input id="fl-ret-number" placeholder="e.g. BA2473" value="${Portal._escapeAttr(ret.flightNumber || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('airline')}</label><input id="fl-ret-airline" placeholder="e.g. British Airways" value="${Portal._escapeAttr(ret.airline || '')}"></div>
            <div class="form-group"><label>${Portal._t('terminal')}</label><input id="fl-ret-terminal" placeholder="e.g. T5" value="${Portal._escapeAttr(ret.terminal || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('departureAirport')}</label><input id="fl-ret-dep-airport" placeholder="e.g. MAD" value="${Portal._escapeAttr(ret.departureAirport || '')}"></div>
            <div class="form-group"><label>${Portal._t('arrivalAirport')}</label><input id="fl-ret-arr-airport" placeholder="e.g. LHR" value="${Portal._escapeAttr(ret.arrivalAirport || '')}"></div>
          </div>
          <div class="form-row form-row-2">
            <div class="form-group"><label>${Portal._t('departureTime')}</label><input type="time" id="fl-ret-dep-time" value="${Portal._escapeAttr(ret.departureTime || '')}"></div>
            <div class="form-group"><label>${Portal._t('arrivalTime')}</label><input type="time" id="fl-ret-arr-time" value="${Portal._escapeAttr(ret.arrivalTime || '')}"></div>
          </div>
          <div class="form-group"><label>${Portal._t('flightNotes')}</label><input id="fl-ret-notes" placeholder="" value="${Portal._escapeAttr(ret.notes || '')}"></div>
        </div>

        <button type="submit" class="btn-primary" style="width:100%;margin-top:0.5rem">${Portal._t('submitFlights')}</button>
      </form>`;
  },

  // Transfers run on the group's arrival and departure days only. A family
  // arriving earlier / leaving later ticks the box and picks its own date.
  _toggleOwnDate(which, own) {
    const t = this.tourData || {};
    const isArr = which === 'arr';
    const input = document.getElementById(isArr ? 'fl-arr-date' : 'fl-ret-date');
    const note = document.getElementById(isArr ? 'fl-arr-early-note' : 'fl-ret-late-note');
    const label = document.getElementById(isArr ? 'fl-arr-date-label' : 'fl-ret-date-label');
    const fixed = isArr ? t.startDate : t.endDate;
    if (note) note.style.display = own ? 'block' : 'none';
    if (label) label.textContent = own ? Portal._t(isArr ? 'yourArrivalDate' : 'yourDepartureDate') : Portal._t('flightDate');
    if (!input) return;
    if (own) {
      input.readOnly = false; input.style.background = '';
      if (isArr && fixed) input.max = fixed; if (!isArr && fixed) input.min = fixed;
      if (input.value === fixed) input.value = '';
      input.focus();
    } else {
      input.readOnly = true; input.style.background = 'var(--gray-50)';
      input.removeAttribute('max'); input.removeAttribute('min');
      if (fixed) input.value = fixed;
    }
  },

  async saveFlights(event) {
    if (event) event.preventDefault();
    if (!this.tourId) return;

    const isFamily = this._portalMode === 'family' && this._familyId;
    const val = id => (document.getElementById(id) || {}).value || '';
    const flightData = {
      familyName: isFamily ? ((this._familyData && this._familyData.name) || '') : '',
      // Kept from earlier saves; the field is no longer asked for.
      bookingRef: (this._flightData && this._flightData.bookingRef) || '',
      arrival: {
        ownArrangement: !!(document.getElementById('fl-arr-early') || {}).checked,
        date: val('fl-arr-date'), flightNumber: val('fl-arr-number').toUpperCase(),
        airline: val('fl-arr-airline'), departureAirport: val('fl-arr-dep-airport').toUpperCase(),
        arrivalAirport: val('fl-arr-arr-airport').toUpperCase(), departureTime: val('fl-arr-dep-time'),
        arrivalTime: val('fl-arr-arr-time'), terminal: val('fl-arr-terminal').toUpperCase(),
        notes: val('fl-arr-notes')
      },
      return: {
        ownArrangement: !!(document.getElementById('fl-ret-late') || {}).checked,
        date: val('fl-ret-date'), flightNumber: val('fl-ret-number').toUpperCase(),
        airline: val('fl-ret-airline'), departureAirport: val('fl-ret-dep-airport').toUpperCase(),
        arrivalAirport: val('fl-ret-arr-airport').toUpperCase(), departureTime: val('fl-ret-dep-time'),
        arrivalTime: val('fl-ret-arr-time'), terminal: val('fl-ret-terminal').toUpperCase(),
        notes: val('fl-ret-notes')
      },
      submittedBy: 'portal'
    };
    // Preserve original createdAt if exists
    if (this._flightData && this._flightData.createdAt) {
      flightData.createdAt = this._flightData.createdAt;
    }

    const ok = isFamily
      ? await DB.saveFamilyFlight(this.tourId, this._familyId, flightData)
      : await DB.saveTourFlights(this.tourId, flightData);
    if (ok) {
      // Brief success feedback then re-render
      const btn = document.querySelector('#section-flights .btn-primary');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = Portal._t('flightsSaved');
        btn.style.background = 'var(--green)';
        setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 2000);
      }
      this._flightData = flightData;
    } else {
      this._showToast(Portal._t('flightsSaveFailed'));
    }
  },

  async _renderOverviewChecklist() {
    const el = document.getElementById('overview-checklist');
    if (!el || !this.tourId) return;

    el.innerHTML = '<div style="text-align:center;padding:1rem"><div class="spinner"></div></div>';

    const isFamily = this._portalMode === 'family' && this._familyId;
    const t = this.tourData;

    // Load data in parallel
    let passengers = [], flights = null, invoicesRaw = null, roomPlan = [], signatures = {};
    const sigPromise = (DB._firebaseReady && !isFamily) ? DB.getTourSignatures(this.tourId) : Promise.resolve({});
    try {
      if (isFamily) {
        [passengers, flights, invoicesRaw, signatures] = await Promise.all([
          DB.getFamilyPassengers(this.tourId, this._familyId).catch(() => []),
          DB.getFamilyFlight(this.tourId, this._familyId),
          Promise.resolve(null),
          DB.getFamilySignatureDocs(this.tourId, this._familyId, sessionStorage.getItem('portal_code'))
        ]);
      } else {
        [passengers, flights, signatures] = await Promise.all([
          DB.getTourPassengers(this.tourId),
          DB.getTourFlights(this.tourId),
          sigPromise
        ]);
      }
    } catch (e) {}

    // Soft-deleted passengers (_removed: true) must not count toward the
    // "all travelers registered" total, otherwise the X/XX number stays
    // stuck on the pre-deletion value.
    passengers = (passengers || []).filter(p => !p._removed);

    roomPlan = (t && t.roomPlan) || [];
    const assignedCount = new Set();
    roomPlan.forEach(room => (room.passengers || []).forEach(id => assignedCount.add(id)));

    const items = [];

    // 1. Passengers added
    const expectedCount = isFamily
      ? (this._familyData ? Portal._familyExpected() : 0)
      : ((t.numStudents||0) + (t.numSiblings||0) + (t.numAdults||0) + (t.numFOC||0));
    const paxOk = passengers.length > 0 && (!expectedCount || passengers.length >= expectedCount);
    items.push({ done: paxOk, label: Portal._t('clTravelersRegistered'), detail: expectedCount ? `${passengers.length}/${expectedCount}` : `${passengers.length}`, section: 'passengers' });

    // 2. Flight details submitted
    const flightsOk = !!(flights && flights.arrival && flights.arrival.flightNumber);
    items.push({ done: flightsOk, label: Portal._t('clFlightDetails'), section: 'flights' });

    // 3. Room plan assigned (organiser only: families do not arrange rooms)
    if (!isFamily) {
      const roomOk = roomPlan.length > 0 && assignedCount.size > 0;
      items.push({ done: roomOk, label: Portal._t('roomAssignments').split(' for ')[0] || 'Room plan', detail: roomOk ? `${assignedCount.size} assigned` : '', section: 'roomplan' });
    }

    // 4. Forms & Consent signed
    if (isFamily) await DB.migrateFamilySignatures(this.tourId, signatures || {}, this._familyId, sessionStorage.getItem('portal_code'));
    const mySignatures = this._mySignatures(signatures || {});
    const requiredForms = this._requiredFormsFor(t, !!isFamily);
    const signedCount = requiredForms.filter(f => mySignatures[f]).length;
    const formsOk = signedCount >= requiredForms.length;
    items.push({ done: formsOk, label: Portal._t('clFormsSigned'), detail: `${signedCount}/${requiredForms.length}`, section: 'forms' });

    // Family-mode extras
    if (isFamily) {
      const passportsOk = passengers.length > 0 && passengers.every(p => p.passportNumber && p.passportExpiry && p.nationality);
      items.push({ done: passportsOk, label: Portal._t('clPassportDetails'), section: 'passengers' });

      const emergencyOk = passengers.length > 0 && passengers.every(p => p.emergencyContact);
      items.push({ done: emergencyOk, label: Portal._t('clEmergencyContacts'), section: 'passengers' });

      if (this._familyPayment) {
        const n = this._familyPaymentNumbers();
        const paymentOk = !!(n && n.total > 0 && n.paid >= n.total - 0.005);
        items.push({ done: paymentOk, label: Portal._t('clPaymentComplete'), detail: n ? Portal._fmtCurrency(n.paid, n.cur) + ' / ' + Portal._fmtCurrency(n.total, n.cur) : '', section: 'payments' });
      }
    }

    const doneCount = items.filter(i => i.done).length;
    const totalItems = items.length;
    const pct = totalItems > 0 ? Math.round((doneCount / totalItems) * 100) : 0;

    el.innerHTML = `
      <div class="checklist-card">
        <h3 style="font-family:var(--font-display);color:var(--navy);font-size:1.05rem;margin-bottom:0.2rem">${Portal._t('checklistTitle')}</h3>
        <p style="font-size:0.82rem;color:var(--gray-400);margin-bottom:0.8rem">${Portal._t('checklistDesc')} &mdash; ${doneCount}/${totalItems} ${Portal._t('clItemsComplete')}</p>
        <div class="checklist-progress"><div class="checklist-progress-fill" style="width:${pct}%"></div></div>
        <div style="display:flex;flex-direction:column;gap:0.1rem">
          ${items.map(item => `
            <div class="checklist-item ${item.done ? 'checklist-done' : ''}" onclick="Portal.showSection('${item.section}')">
              <span class="checklist-icon">${item.done ? '&#10003;' : '&#9675;'}</span>
              <span>${item.label}</span>
              ${item.detail ? `<span style="margin-left:auto;font-size:0.78rem;color:var(--gray-400)">${item.detail}</span>` : ''}
            </div>
          `).join('')}
        </div>
      </div>`;
  },

  _fmtCurrency(amount, currency) {
    const symbols = { EUR: '\u20AC', USD: '$', GBP: '\u00A3' };
    const sym = symbols[currency] || currency || '\u20AC';
    return sym + (Number(amount) || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },

  // ── Utility helpers ──
  // A plain date such as '2027-06-24' is a calendar day, not a moment. new Date()
  // reads it as midnight UTC, which in the Americas is still the day before, so
  // US families saw every date one day early. Build it in the viewer's own zone.
  _day(d) {
    const m = typeof d === 'string' && /^(\d{4})-(\d{2})-(\d{2})$/.exec(d.trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(d);
  },

  _fmtDate(d) {
    if (!d) return '\u2014';
    return Portal._day(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  },

  _fmtTime(d) {
    if (!d) return '';
    const dt = new Date(d);
    return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ' ' +
           dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  },

  _escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  _escapeAttr(str) {
    return (str || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
};

// Boot portal
document.addEventListener('DOMContentLoaded', () => Portal.init());
