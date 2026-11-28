
export interface ICreateEventPayload {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;

  organizer_id: number;
}

export interface ICreateEventDBPayload extends ICreateEventPayload {
  available_seats: number;
}
