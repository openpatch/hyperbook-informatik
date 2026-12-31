package nrw;

/** A queue: what came first leaves first. */
public class Queue<ContentType> {
  private static class Node<T> {
    final T content;
    Node<T> next;

    Node(T content) {
      this.content = content;
    }
  }

  private Node<ContentType> head;
  private Node<ContentType> tail;

  public Queue() {}

  public boolean isEmpty() {
    return this.head == null;
  }

  /** Adds an object at the end; null changes nothing. */
  public void enqueue(ContentType pContent) {
    if (pContent == null) {
      return;
    }
    Node<ContentType> node = new Node<>(pContent);
    if (this.head == null) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
  }

  /** Removes the first object, if there is one. */
  public void dequeue() {
    if (this.head != null) {
      this.head = this.head.next;
      if (this.head == null) {
        this.tail = null;
      }
    }
  }

  /** The first object, or null if the queue is empty. */
  public ContentType front() {
    return this.head == null ? null : this.head.content;
  }

  @Override
  public String toString() {
    StringBuilder text = new StringBuilder("[");
    for (Node<ContentType> n = this.head; n != null; n = n.next) {
      text.append(n == this.head ? "" : ", ").append(n.content);
    }
    return text.append("]").toString();
  }
}
