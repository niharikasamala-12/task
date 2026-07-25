// Unit test for the taskApi service layer. Mocks axiosClient so no real HTTP
// call is made; verifies the correct method/URL/params are used.
import axiosClient from '../api/axiosClient';
import { taskApi } from '../api/taskApi';

jest.mock('../api/axiosClient');
const mockedAxios = axiosClient as jest.Mocked<typeof axiosClient>;

describe('taskApi', () => {
  afterEach(() => jest.clearAllMocks());

  it('list() calls GET /tasks/ with search/status/priority params', async () => {
    mockedAxios.get.mockResolvedValue({ data: [] });

    await taskApi.list({ search: 'milk', status: 'TODO', priority: 'LOW' });

    expect(mockedAxios.get).toHaveBeenCalledWith('/tasks/', {
      params: { search: 'milk', status: 'TODO', priority: 'LOW' },
    });
  });

  it('create() posts the task payload to /tasks/', async () => {
    const payload = {
      title: 'New task',
      description: '',
      priority: 'MEDIUM' as const,
      status: 'TODO' as const,
      due_date: null,
    };
    mockedAxios.post.mockResolvedValue({ data: { id: 1, ...payload } });

    await taskApi.create(payload);

    expect(mockedAxios.post).toHaveBeenCalledWith('/tasks/', payload);
  });

  it('remove() calls DELETE on the correct task id', async () => {
    mockedAxios.delete.mockResolvedValue({});

    await taskApi.remove(7);

    expect(mockedAxios.delete).toHaveBeenCalledWith('/tasks/7/');
  });

  it('stats() calls GET /tasks/stats/', async () => {
    mockedAxios.get.mockResolvedValue({ data: { total: 0 } });

    await taskApi.stats();

    expect(mockedAxios.get).toHaveBeenCalledWith('/tasks/stats/');
  });
});
