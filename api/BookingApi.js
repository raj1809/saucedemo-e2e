export class BookingApi {
  constructor(request) {
    this.request = request;
    this.token = null;
  }

  async login(username, password) {
    const response = await this.request.post('/auth', {
      data: { username, password },
    });
    const body = await response.json();
    if (!body.token) {
      throw new Error(`Booking API login failed: ${JSON.stringify(body)}`);
    }
    this.token = body.token;
  }

  async create(booking) {
    const response = await this.request.post('/booking', { data: booking });
    if (!response.ok()) {
      throw new Error(`Create booking failed: ${response.status()}`);
    }
    return response.json();
  }

  async get(id) {
    return this.request.get(`/booking/${id}`);
  }

  async update(id, booking) {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeaders(),
    });
  }

  async delete(id) {
    return this.request.delete(`/booking/${id}`, {
      headers: this.authHeaders(),
    });
  }

  // No token means no header, so a guest sends no login at all.
  authHeaders() {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }
}
